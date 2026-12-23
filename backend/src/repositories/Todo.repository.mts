import type { Pool, ResultSetHeader, RowDataPacket } from "mysql2/promise";
import type { CreateTodoModel } from "../models/CreateTodoModel.mjs";
import type { UpdateTodoModel } from "../models/UpdateTodoModel.mjs";
import type { TodoModel } from "../models/TodoModel.mjs";

export class TodoRepository
{
    constructor(private readonly db:Pool)
    {}
    async createTodo(todoModel:CreateTodoModel):Promise<number>
    {
         const [result] =  await this.db.execute<ResultSetHeader>("INSERT INTO tasks (author_id,title,description,parent_task_id,created_at,deadline_at,completed_at) VALUES (?,?,?,?,NOW(),?,?)",
            [todoModel.author_id,todoModel.title,todoModel.description?? null,todoModel.parentTaskId??null,todoModel.deadlineAt??null,todoModel.completedAt??null]
        );
        return result.insertId;
    }
    async deleteTodo(todoId:number)
    {
        const [result] = await this.db.execute<ResultSetHeader>("DELETE FROM tasks WHERE id=?",[todoId]);
        if(result.affectedRows<1)
            throw new Error("Cannot delete todo that doesn't exist!");
    }
    async updateTodo(todoId:number,todoModel:UpdateTodoModel)
    {
        const [result] = await this.db.execute<ResultSetHeader>("UPDATE tasks SET title= IF(:update_title,:title,title),parent_task_id=IF(:update_parent_task_id,:parent_task_id,parent_task_id), description=IF(:update_description,:description,description),deadline_at=IF(:update_deadline_at,:deadline_at,deadline_at),completed_at=IF(:update_completed_at,:completed_at,completed_at) WHERE id = :id",
            {
                id:todoId,
                update_title: todoModel.title!=undefined,
                update_parent_task_id: todoModel.parentTaskId!=undefined,
                update_description:todoModel.description!=undefined,
                update_deadline_at:todoModel.deadlineAt!=undefined,
                update_completed_at:todoModel.completedAt!=undefined,
                title:todoModel.title??null,
                parent_task_id:todoModel.parentTaskId??null,
                description:todoModel.description??null,
                deadline_at:todoModel.deadlineAt??null,
                completed_at:todoModel.completedAt??null
            }
        );
        if(result.affectedRows<1)
                throw new Error("Cannot updated todo !");
    }
    async tryGetTodoTree(todoId:number):Promise<TodoModel|undefined>
    {
        let todoModelsMap:Map<number,TodoModel>= new Map<number,TodoModel>();
        const [result] = await this.db.execute<RowDataPacket[]>("CALL todocer.GetTaskTree(:task_id)",
            {
            task_id:todoId
        });
        for(let row of result)
        {
            todoModelsMap.set(row!.id,{
                id:row!.id,
                authorId:row!.author_id,
                title:row!.title,
                parentTaskId:row!.parent_task_id,
                childrens:[],
                createdAt:row!.created_at,
                deadlineAt:row!.deadline_at,
                completedAt:row!.completed_at
            });
        }
        for(let [_,todo] of todoModelsMap)
        {
            if(todo.parentTaskId !=null)
                todoModelsMap.get(todo.parentTaskId)?.childrens.push(todo);
        }
        let todo = Array.from(todoModelsMap.values()).filter((todoModel) => todoModel.parentTaskId==null)[0];
        return todo;
    }
    async listUserTodoTrees(userId:number,limit:number,offset:number):Promise<TodoModel[]>
    {
        let todoModelsMap:Map<number,TodoModel>= new Map<number,TodoModel>();
        const [result] = await this.db.execute<RowDataPacket[]>("CALL todocer.GetUserTaskTree(:user_id, :limit_count, :offset_count)",{
            user_id:userId,
            limit_count:limit,
            offset_count:offset
        });
        for(let row of result)
        {
            todoModelsMap.set(row!.id,{
                id:row!.id,
                authorId:row!.author_id,
                title:row!.title,
                parentTaskId:row!.parent_task_id,
                childrens:[],
                createdAt:row!.created_at,
                deadlineAt:row!.deadline_at,
                completedAt:row!.completed_at
            });
        }
        for(let [_,todo] of todoModelsMap)
        {
            if(todo.parentTaskId !=null)
                todoModelsMap.get(todo.parentTaskId)?.childrens.push(todo);
        }
        return Array.from(todoModelsMap.values()).filter((todoModel) => todoModel.parentTaskId==null);
    }
}