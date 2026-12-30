export interface UpdateTodoDto
{
    title?:string;
    description?:string|null;
    parentTaskId?:number|null;
    deadlineAt?:Date|null;
    completedAt?:Date|null;
}
export function updateTodoDtoToSnakeCase(updateTodoDto:UpdateTodoDto)
{
    console.log(updateTodoDto);
    return {
        title:updateTodoDto.title,
        description:updateTodoDto.description,
        parent_task_id:updateTodoDto.parentTaskId,
        deadline_at:updateTodoDto.deadlineAt===undefined ? undefined :updateTodoDto.completedAt?.toISOString()??null,
        completed_at:updateTodoDto.completedAt ===undefined ? undefined : updateTodoDto.completedAt?.toISOString()??null
    }
}