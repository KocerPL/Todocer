import "reflect-metadata";
import { createExpressServer } from "routing-controllers";
import { OAuthController } from "./controlers/oauth.controller.mjs";




const app = createExpressServer({
    controllers: [
        OAuthController
    ],

    routePrefix:"",

    authorizationChecker: async (action,roles) =>{
        //TODO VALIDATE

        const user = action.request.user;
        if(!user)
            return false;
        if( roles.length=== 0)
            return true;
        return roles.some(
            role => user.roles?.includes(role)
        )
    },
    currentUserChecker: async(action)=>{
        return action.request.user;
    },
    defaultErrorHandler: true
});
export default app;