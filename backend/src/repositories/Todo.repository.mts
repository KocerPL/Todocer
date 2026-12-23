import type { Pool } from "mysql2/promise";
import type { CreateTodoModel } from "../models/CreateTodoModel.mjs";

export class TodoRepository
{
    constructor(private readonly db:Pool)
    {}
    createTodo(todoModel:CreateTodoModel)
    {

    }
    deleteTodo(todoId:number)
    {

    }
    updateTodo(todoId:number)
    {

    }
    getTodoTree(todoId:number)
    {

    }
    listUserTodoTrees(userId:number,limit:number,offset:number)
    {

    }
}