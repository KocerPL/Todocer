
export interface TodoModel
{
    id:number;
    authorId:number;
    title:string;
    description?:string;
    parentTaskId?:number|null;
    childrens:TodoModel[];
    createdAt:Date;
    deadlineAt?:Date;
    completedAt?:Date;
}