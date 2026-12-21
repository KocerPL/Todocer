import { createHash, randomBytes } from "node:crypto";
import type { OAuthRepository } from "../repositories/OAuth.repository.mjs";
import type { Config } from "../config.mjs";


export class OAuthService
{
    constructor(private readonly r_OAuth:OAuthRepository,private readonly config:Config)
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
            expiresAt:new Date(now.getTime()+5*60000),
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
    async callback(code:string, state:string)
    {
        const stateHash = createHash("sha256").update(state).digest("hex");

        if(!await this.r_OAuth.hasOpenLoginTransaction(stateHash))
            throw new Error("User not authorized!");
       
        const transaction =await  this.r_OAuth.getOpenLoginTransaction(stateHash);
        

    }
}