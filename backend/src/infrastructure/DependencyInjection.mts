import { useContainer } from "routing-controllers";
import { OAuthController } from "../controlers/OAuth.controller.mjs";
import { OAuthService } from "../services/OAuth.service.mjs";
import configJson from "../../config.json" with { type: "json" };
import type { Config } from "../config.mjs";
import { Database } from "./Database.mjs";
import { OAuthRepository } from "../repositories/OAuth.repository.mjs";
import { UserRepository } from "../repositories/User.repository.mjs";
import { UserSessionRepository } from "../repositories/UserSession.repository.mjs";
import { TokenService } from "../services/Token.service.mjs";
import type { AuthorizationChecker } from "routing-controllers/types/AuthorizationChecker.js";
import { createAuthorizationChecker } from "../AuthorizationVerifier.mjs";
import { CurrentController } from "../controlers/Current.controller.mjs";
const config:Config = configJson;
const dbWrapper:Database = new Database(config);
const db = dbWrapper.get();
//Repositories
const r_OAuth:OAuthRepository = new OAuthRepository(db);
const r_Users:UserRepository = new UserRepository(db);
const r_UserSessions:UserSessionRepository = new UserSessionRepository(db);
//Services
const s_Token:TokenService = new TokenService(config);
const s_OAuth:OAuthService = new OAuthService(r_OAuth,r_Users,r_UserSessions,s_Token,config);

export const authorizationChecker:AuthorizationChecker = createAuthorizationChecker(r_UserSessions);
useContainer({
    get<T>(someClass: new (...args:any[])=>T):T {
        switch(someClass)
        {
            case OAuthController:
                return new OAuthController(s_OAuth,config) as T;
            case CurrentController:
                return new CurrentController() as T;
            default:
                throw new Error("Unknown dependency: ${someClass.name}")
        }
    }
})