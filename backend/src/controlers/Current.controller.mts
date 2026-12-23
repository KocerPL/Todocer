import { Authorized, Get, JsonController, Req } from "routing-controllers";
import type {Request} from "express";
import { userModelToUserDto } from "../models/User.model.mjs";
import type { AuthorizedRequest } from "../utils/AuthorizedRequest.mjs";

@JsonController("/api/current")
export class CurrentController
{
    @Authorized()
    @Get("/user")
    getUser(@Req() request:AuthorizedRequest)
    {
        return request.user;
    }
    @Authorized()
    @Get("/session")
    getSession(@Req() request:AuthorizedRequest)
    {
        return request.session;
    }
}