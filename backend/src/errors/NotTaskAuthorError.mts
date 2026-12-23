import { AppError } from "./AppError.mjs";

export class NotTaskAuthorError extends AppError
{
    constructor(public readonly taskId:number)
    {
        super(`You are not author of task ${taskId}.`,403);
    }
}