import { createRemoteJWKSet, jwtVerify, type RemoteJWKSet } from "jose";
import type { Config } from "../config.mjs";

export class TokenService
{
    private jwks:RemoteJWKSet;
    constructor(private readonly config:Config)
    {
        this.jwks = createRemoteJWKSet(
            new URL(config.oauth.keysEndpoint)
        )
    }
    async validateIdToken(idToken:string,expectedNonce:string)
    {
        const {payload} = await jwtVerify(
            idToken,
            this.jwks,
            {
                issuer:this.config.oauth.issuer,
                audience:this.config.oauth.clientId
            }
        );
        if(payload.nonce !==expectedNonce)
            throw new Error("Invalid ID token nonce!");

        if(
            typeof payload.sub !== "string" ||
            typeof payload.exp !== "number"
        ) {
            throw new Error("Invalid id token claims!");
        }
        return {
            issuer: payload.iss!,
            subject: payload.sub,
            username: 
                typeof payload.preferred_username === "string"
                ? payload.preferred_username : null,
            email:
                typeof payload.email ==="string"
                ? payload.email : null
        };
    }
}