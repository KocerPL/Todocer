import { Get, JsonController } from "routing-controllers";

@JsonController("/api/oauth")
export class OAuthController
{
    @Get("/login")
    login()
    {
        return {test:"test"};
    }
    @Get("/callback")
    callback()
    {
        
    }
}