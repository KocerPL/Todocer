import { useContainer } from "routing-controllers";
import { OAuthController } from "../controlers/OAuth.controller.mjs";
import { OAuthService } from "../services/OAuth.service.mjs";
import configJson from "../../config.json" with { type: "json" };
import type { Config } from "../config.mjs";
import { Database } from "./Database.mjs";
import { OAuthRepository } from "../repositories/OAuth.repository.mjs";
const config:Config = configJson;
const dbWrapper:Database = new Database(config);
const db = dbWrapper.get();
//Repositories
const r_OAuth:OAuthRepository = new OAuthRepository(db);

//Services
const s_OAuth:OAuthService = new OAuthService(r_OAuth,config);


useContainer({
    get<T>(someClass: new (...args:any[])=>T):T {
        if(someClass==OAuthController){
            return new OAuthController(s_OAuth) as T
        }
        throw new Error("Unknown dependency: ${someClass.name}")
    }
})