import { title } from "node:process";

export interface CreateTodoDto
{
    title:string;
    description?:string|undefined;
    parentTaskId?:number|undefined;
    deadlineAt?:Date|undefined;
    completedAt?:Date|undefined;
}
export interface SnakeCaseCreateTodoDto
{
    title:string;
    description?:string|undefined;
    parent_task_id?:number|undefined;
    deadline_at?:Date|undefined;
    completed_at?:Date|undefined;
}

export function fromSnakeCaseCreateTodoDto(scDto:SnakeCaseCreateTodoDto):CreateTodoDto
{
    return {
        title:scDto.title,
        description:scDto.description,
        parentTaskId:scDto.parent_task_id,
        deadlineAt:scDto.deadline_at,
        completedAt:scDto.completed_at
    }
}