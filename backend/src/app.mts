import "reflect-metadata";
import "./infrastructure/DependencyInjection.mjs";
import { useExpressServer } from "routing-controllers";
import { OAuthController } from "./controlers/OAuth.controller.mjs";
import express from "express";
import cookieParser from "cookie-parser";
import { authorizationChecker, getConfig } from "./infrastructure/DependencyInjection.mjs";
import { CurrentController } from "./controlers/Current.controller.mjs";
import { TodoController } from "./controlers/Todo.controller.mjs";
import { ErrorHandler } from "./infrastructure/ErrorHandler.mjs";


const app = express();
app.use(cookieParser());
useExpressServer(app,{
    controllers: [
        OAuthController,
        CurrentController,
        TodoController
    ],
    routePrefix:"",
    middlewares:[
        ErrorHandler
    ],
    authorizationChecker,
    currentUserChecker: async(action)=>{
        return action.request.user;
    },
    cors:{
        origin: getConfig().frontend.mainPageUrl,
        credentials:true
    },
    defaultErrorHandler: false
});

export default app;
