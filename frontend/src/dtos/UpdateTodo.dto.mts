export interface UpdateTodoDto
{
    title?:string;
    description?:string|null;
    parentTaskId?:number|null;
    deadlineAt?:Date|null;
    completedAt?:Date|null;
}
export async function updateTodoDtoToSnakeCase(updateTodoDto:UpdateTodoDto)
{
    return {
        title:updateTodoDto.title,
        description:updateTodoDto.description,
        parent_task_id:updateTodoDto.parentTaskId,
        deadline_at:updateTodoDto.deadlineAt,
        completed_at:updateTodoDto.completedAt
    }
}