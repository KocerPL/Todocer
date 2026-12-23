export interface UpdateTodoModel
{
    title?:string;
    description?:string|null;
    parentTaskId?:number|null;
    deadlineAt?:Date|null;
    completedAt?:Date|null;
}