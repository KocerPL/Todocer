
export interface TodoDto
{
    id:number;
    authorId:number;
    title:string;
    description?:string|undefined;
    childrens:TodoDto[];
    createdAt:Date;
    deadlineAt?:Date|undefined;
    completedAt?:Date|undefined;
}