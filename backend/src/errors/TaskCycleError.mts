import { AppError } from "./AppError.mjs";

export class TaskCycleError extends AppError
{
    constructor(public readonly taskId:number,public readonly triedParentTaskId:number)
    {
        super(`Cannot make task with id ${triedParentTaskId} a parent of ${taskId}, because it causes cyclic reference!`,400);
    }
}