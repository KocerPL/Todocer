
export interface CreateTodoModel
{
    author_id:number;
    title:string;
    description?:string;
    parentTaskId?:number;
    deadlineAt?:Date;
    completedAt?:Date;
}