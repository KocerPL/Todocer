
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
export interface TodoDtoSnakeCase
{
    id:number,
    author_id:number,
    title:string,
    description:string|undefined,
    childrens:TodoDtoSnakeCase[],
    created_at:Date,
    deadline_at:Date|undefined,
    completed_at:Date|undefined
}
export function todoDtoToSnakeCaseSingle(todoDto:TodoDto):TodoDtoSnakeCase
{
    return {
        id:todoDto.id,
        author_id:todoDto.authorId,
        title:todoDto.title,
        description:todoDto.description,
        childrens: [],
        created_at:todoDto.createdAt,
        deadline_at:todoDto.deadlineAt,
        completed_at:todoDto.completedAt
    }
}
export function todoDtoToSnakeCase(todoDto:TodoDto):TodoDtoSnakeCase
{
    let childrens = [];
    for(let child of todoDto.childrens)
    {
        childrens.push(todoDtoToSnakeCase(child));
    }
    let snakeCase = todoDtoToSnakeCaseSingle(todoDto);
    snakeCase.childrens = childrens;
    return snakeCase;
}