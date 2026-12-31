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
export function fromSnakeCaseTodoDtoSingle(scTodoDto:any):TodoDto
{
    return {
        id:scTodoDto.id,
        authorId:scTodoDto.author_id,
        title:scTodoDto.title,
        description:scTodoDto.description,
        childrens:[],
        createdAt:new Date(scTodoDto.created_at),
        deadlineAt:scTodoDto.deadline_at? new Date(scTodoDto.deadline_at):undefined,
        completedAt:scTodoDto.completed_at? new Date(scTodoDto.completed_at):undefined
    }
}
export function fromSnakeCaseTodoDto(scTodoDto:any):TodoDto
{
    let parent = fromSnakeCaseTodoDtoSingle(scTodoDto);
    for(let i =0 ;i<scTodoDto.childrens.length;i++)
    {
        parent.childrens.push(fromSnakeCaseTodoDto(scTodoDto.childrens[i]));
    }
    return parent;
}