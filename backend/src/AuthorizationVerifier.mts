import type { AuthorizationChecker } from "routing-controllers/types/AuthorizationChecker.js";
import { UserSessionRepository } from "./repositories/UserSession.repository.mjs";
import { createHash } from "crypto";
import { userModelToUserDto } from "./models/User.model.mjs";



export function createAuthorizationChecker(r_Sessions:UserSessionRepository):AuthorizationChecker
{
    return async (action,roles):Promise<boolean> =>{
        const sessionToken:string|undefined = action.request.cookies?.todocer_token;
        if(!sessionToken)
            return false;

        const tokenHash = createHash("sha256")
        .update(sessionToken)
        .digest("hex");

        let suModel = await r_Sessions.tryGetOpenSessionAndUserWithTokenHash(tokenHash);
        if(suModel == undefined)
           return false;
        action.request.user = userModelToUserDto(suModel.user);
        action.request.session = {
            createdAt: suModel.session.createdAt,
            expiresAt:suModel.session.expiresAt
        };
        if(roles.length===0)
            return true;
        //Here i can add the role verification, which isn't specified in requirements
        return false;
    };
}