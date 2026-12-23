import { createHash, randomBytes } from "node:crypto";
import type { OAuthRepository } from "../repositories/OAuth.repository.mjs";
import type { Config } from "../config.mjs";
import type { DexResponseDto } from "../dto/DexResponse.dto.mjs";
import type { TokenService } from "./Token.service.mjs";
import type { UserRepository } from "../repositories/User.repository.mjs";
import { userModelToUserDto, type UserModel } from "../models/User.model.mjs";
import type { UserSessionRepository } from "../repositories/UserSession.repository.mjs";
import type { UserSessionDto } from "../dto/UserSession.dto.mjs";


export class OAuthService
{
    constructor(private readonly r_OAuth:OAuthRepository,private readonly r_Users:UserRepository ,private readonly r_UserSessions:UserSessionRepository, private readonly s_Token:TokenService, private readonly config:Config)
    {}
    async login():Promise<string>
    {
        const state = randomBytes(32).toString("base64url");
        const nonce = randomBytes(32).toString("base64url");
        const codeVerifier = randomBytes(32).toString("base64url");
        const codeChallenge =createHash("sha256").update(codeVerifier).digest("base64url");
        const stateHash = createHash("sha256").update(state).digest("hex");
        const now = new Date();
        await this.r_OAuth.createLoginTransaction({
            stateHash,
            codeVerifier,
            nonce,
            createdAt:now,
            expiresAt:new Date(now.getTime()+30*60000),
            redirectUri:this.config.oauth.redirectUri,
            completedAt:null
        });
        const authorizationUrl = new URL(
            this.config.oauth.authorizationEndpoint
        );
        authorizationUrl.searchParams.set("state",state);
        authorizationUrl.searchParams.set("client_id",this.config.oauth.clientId);
        authorizationUrl.searchParams.set("redirect_uri",this.config.oauth.redirectUri);
        authorizationUrl.searchParams.set("response_type","code");
        authorizationUrl.searchParams.set("scope","openid profile email");
        authorizationUrl.searchParams.set("nonce",nonce);
        authorizationUrl.searchParams.set("code_challenge",codeChallenge);
        authorizationUrl.searchParams.set("code_challenge_method","S256");
        return authorizationUrl.toString();
    }
    private async exchangeCodeForToken(code:string,codeVerifier:string,redirectUri:string):Promise<DexResponseDto>
    {
        const credentials = Buffer.from(`${this.config.oauth.clientId}:${this.config.oauth.clientSecret}`).toString("base64");
        const response = await fetch(this.config.oauth.tokenEndpoint, {
            method:"POST",
            headers: {
                "Content-Type":"application/x-www-form-urlencoded",
                "Authorization": `Basic ${credentials}`
            },
            body: new URLSearchParams({
                grant_type:"authorization_code",
                code,
                redirect_uri:redirectUri,
                code_verifier:codeVerifier
            })
        });
        if(!response.ok)
        {
            const error = await response.text();
            throw new Error(`Dex token exchange failed with error: ${error}`);
        }
        const respJson = await response.json();
        console.log(respJson);
        if(!respJson.id_token)
            throw new Error("Dex didn't return id token!");
        return {
            accessToken:respJson.access_token,
            tokenType:respJson.token_type,
            expiresIn:respJson.expires_in,
            idToken:respJson.id_token,
            refreshToken:respJson.refresh_token
        };
    }
    async callback(code:string, state:string):Promise<UserSessionDto>
    {
        const stateHash = createHash("sha256").update(state).digest("hex");

        if(!await this.r_OAuth.hasOpenLoginTransaction(stateHash))
            throw new Error("User not authorized!");
       
        const transaction =await  this.r_OAuth.getOpenLoginTransaction(stateHash);
        const token = await this.exchangeCodeForToken(code,transaction.codeVerifier,transaction.redirectUri??this.config.oauth.redirectUri);
        const identity = await this.s_Token.validateIdToken(
            token.idToken,
            transaction.nonce
        );
        let user:UserModel;
        if(!await this.r_Users.hasUserWithExternalIdentity(identity.issuer,identity.subject))
        {
            const id = await this.r_Users.createUser({
                username:identity.username??"Unknown",
                issuer:identity.issuer,
                subject:identity.subject
            });
            user = {
                id,
                username:identity.username??"Unknown",
                issuer:identity.issuer,
                subject:identity.subject,
                createdAt:new Date(),
                updatedAt:undefined
            }
        }
        else 
            user = await this.r_Users.findByExternalIdentity(identity.issuer,identity.subject);

        const sessionToken = randomBytes(32).toString("base64url");
        const sessionTokenHash = createHash("sha256").update(sessionToken).digest("hex");
        const expiresAt = new Date((new Date()).getTime()+7*24*60*60000);
        await this.r_UserSessions.createSession({
            tokenHash:sessionTokenHash,
            expiresAt,
            userId:user.id
        });
        return {token:sessionToken,expiresAt};
    }
    async status(token:string)
    {
            const tokenHash = createHash("sha256")
                .update(token)
                .digest("hex");
        
                let suModel = await this.r_UserSessions.tryGetOpenSessionAndUserWithTokenHash(tokenHash);
                if(suModel == undefined)
                   return {status:"unauthenticated"};
                const user = userModelToUserDto(suModel.user);
               return {status:"authenticated",user:{
                    id:user.id,
                    username:user.username
               }}
    }
}