import "reflect-metadata";
import "./infrastructure/DependencyInjection.mjs";
import { createExpressServer, useExpressServer } from "routing-controllers";
import { OAuthController } from "./controlers/OAuth.controller.mjs";
import express from "express";
import cookieParser from "cookie-parser";
import { createHash } from "node:crypto";
import { authorizationChecker } from "./infrastructure/DependencyInjection.mjs";
import { CurrentController } from "./controlers/Current.controller.mjs";


const app = express();
app.use(cookieParser());
useExpressServer(app,{
    controllers: [
        OAuthController,
        CurrentController
    ],
    routePrefix:"",

    authorizationChecker,
    currentUserChecker: async(action)=>{
        return action.request.user;
    },
    defaultErrorHandler: true
});

export default app;
