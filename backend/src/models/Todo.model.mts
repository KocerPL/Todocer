
export interface TodoModel
{
    id:number;
    authorId:number;
    title:string;
    description?:string|undefined;
    parentTaskId?:number|undefined;
    childrens:TodoModel[];
    createdAt:Date;
    deadlineAt?:Date|undefined;
    completedAt?:Date|undefined;
}