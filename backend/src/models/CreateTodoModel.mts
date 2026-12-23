
export interface CreateTodoModel
{
    authorId:number;
    title:string;
    description?:string|undefined;
    parentTaskId?:number|undefined;
    deadlineAt?:Date|undefined;
    completedAt?:Date|undefined;
}