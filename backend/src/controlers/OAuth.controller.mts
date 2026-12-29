import { Get, JsonController, QueryParam, Redirect, Req, Res} from "routing-controllers";
import type { OAuthService } from "../services/OAuth.service.mjs";
import type {Response,Request} from "express";
import type { Config } from "../config.mjs";
import { createHash } from "crypto";

@JsonController("/api/oauth")
export class OAuthController
{
    constructor(private readonly s_oauth:OAuthService,private readonly config:Config)
    {}
    @Get("/login")
    async login(@Res() response: Response):Promise<Response>
    {
        let redirectStr = await this.s_oauth.login();
        response.redirect(302,redirectStr);
        return response;
    }
    @Get("/callback")
    async callback(
        @QueryParam("code") code:string,
        @QueryParam("state") state:string,
         @Res() response: Response
    )
    {
        let session = await this.s_oauth.callback(code,state);
        response.cookie("todocer_token",session.token,{
            httpOnly: true,
            secure:false,
            sameSite:"lax",
            path: "/",
            expires:session.expiresAt
        })
        response.redirect(this.config.frontend.mainPageUrl);
        return response;
    }
    @Get("/status")
    async status(@Req() request:Request)
    {
        const sessionToken:string|undefined = request.cookies?.todocer_token;
        if(!sessionToken)
            return {status:"unauthenticated"};
        
        return await this.s_oauth.status(sessionToken);
    }
}