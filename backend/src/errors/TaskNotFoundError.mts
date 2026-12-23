import { AppError } from "./AppError.mjs";

export class TaskNotFoundError extends AppError
{
    constructor(taskId:number)
    {
        super(`Cannot find task with id: ${taskId}!`,404);
    }
}