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


useContainer({
    get<T>(someClass: new (...args:any[])=>T):T {
        if(someClass==OAuthController){
            return new OAuthController(s_OAuth,config) as T
        }
        throw new Error("Unknown dependency: ${someClass.name}")
    }
})