export interface UpdateTodoDto
{
    title?:string|undefined;
    description?:string|null|undefined;
    parentTaskId?:number|null|undefined;
    deadlineAt?:Date|null|undefined;
    completedAt?:Date|null|undefined;
}
export interface SnakeCaseUpdateTodoDto
{
    title?:string|undefined;
    description?:string|null|undefined;
    parent_task_id?:number|null|undefined;
    deadline_at?:Date|null|undefined;
    completed_at?:Date|null|undefined;
}
export function fromSnakeCaseUpdateTodoDto(scTodoDto:SnakeCaseUpdateTodoDto):UpdateTodoDto
{
    return {
        title:scTodoDto.title,
        description:scTodoDto.description,
        parentTaskId:scTodoDto.parent_task_id,
        deadlineAt:scTodoDto.deadline_at,
        completedAt:scTodoDto.completed_at
    }
}