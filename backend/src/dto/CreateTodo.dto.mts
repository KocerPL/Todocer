export interface CreateTodoDto
{
    title:string;
    description?:string|undefined;
    parentTaskId?:number|undefined;
    deadlineAt?:Date|undefined;
    completedAt?:Date|undefined;
}