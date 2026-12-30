export interface UpdateTodoModel
{
    title?:string|undefined;
    description?:string|null|undefined;
    parentTaskId?:number|null|undefined;
    deadlineAt?:Date|null|undefined;
    completedAt?:Date|null|undefined;
}