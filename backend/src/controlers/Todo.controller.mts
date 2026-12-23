import { Authorized, Delete, Get, JsonController, Patch, Post } from "routing-controllers";

@JsonController("/api/todo")
export class TodoController
{   
    @Get()
    @Authorized()
    async getTodoTree()
    {
        
    }
    @Post()
    @Authorized()
    async postTodo()
    {
        
    }
    @Get("/{task_id}")
    @Authorized()
    async getTodo()
    {

    }
    @Patch("/{task_id}")
    @Authorized()
    async patchTodo()
    {

    }
    @Delete("/{task_id}")
    async deleteTodo()
    {

    }

}