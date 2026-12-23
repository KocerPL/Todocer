
export interface TodoModel
{
    id:number;
    author_id:number;
    title:string;
    description?:string;
    childrens:TodoModel[];
    createdAt:Date;
    deadlineAt?:Date;
    completedAt?:Date;
}