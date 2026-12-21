import { Get, JsonController, Redirect, Res} from "routing-controllers";
import type { OAuthService } from "../services/OAuth.service.mjs";
import type {Response} from "express";

@JsonController("/api/oauth")
export class OAuthController
{
    constructor(private readonly s_oauth:OAuthService)
    {}
    @Get("/login")
    async login(@Res() response: Response):Promise<Response>
    {
        let redirectStr = await this.s_oauth.login();
        response.redirect(302,redirectStr);
        return response;
    }
    @Get("/callback")
    async callback()
    {
        
    }
}