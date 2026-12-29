export interface CreateTodoDto
{
    title:string;
    description?:string|undefined;
    parentTaskId?:number|undefined;
    deadlineAt?:Date|undefined;
    completedAt?:Date|undefined;
}
export function createTodoDtoToSnakeCase(createTodoDto:CreateTodoDto)
{
    return {
        title:createTodoDto.title,
        description:createTodoDto.description,
        parent_task_id:createTodoDto.parentTaskId,
        deadline_at:createTodoDto.deadlineAt,
        completed_at:createTodoDto.completedAt
    }
}