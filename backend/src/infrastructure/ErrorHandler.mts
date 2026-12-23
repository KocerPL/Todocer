import type { NextFunction } from "express";
import { Middleware, type ExpressErrorMiddlewareInterface } from "routing-controllers";
import type {Response} from "express";
import { AppError } from "../errors/AppError.mjs";


@Middleware({type: "after"})
export class ErrorHandler implements ExpressErrorMiddlewareInterface {
    error(
        error:Error,
        request:Request,
        response:Response,
        next: NextFunction
    ):void
    {
        if(response.headersSent) {
            next(error);
            return;
        }
        if(error instanceof AppError)
        {
            response.status(error.statusCode).json({
                message: error.message
            });
            return;
        }
        console.error(error);
        response.status(500).json({
            message: "Internal server error."
        });
    }
}