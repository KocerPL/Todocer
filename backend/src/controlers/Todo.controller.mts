import { Authorized, Body, Delete, Get, JsonController, Param, Patch, Post, Req } from "routing-controllers";
import { fromSnakeCaseCreateTodoDto, type CreateTodoDto, type SnakeCaseCreateTodoDto } from "../dto/CreateTodo.dto.mjs";
import type { TodoService } from "../services/Todo.service.mjs";
import type { AuthorizedRequest } from "../utils/AuthorizedRequest.mjs";
import type { GetTodoTreesDto } from "../dto/GetTodoTrees.dto.mjs";
import { fromSnakeCaseUpdateTodoDto, type SnakeCaseUpdateTodoDto, type UpdateTodoDto } from "../dto/UpdateTodo.dto.mjs";
import { todoDtoToSnakeCase } from "../dto/Todo.dto.mjs";

@JsonController("/api/todo")
export class TodoController
{   
    constructor(private readonly s_todo:TodoService)
    {

    }
    @Get()
    @Authorized()
    async getTodoTrees(@Req() req:AuthorizedRequest,@Body() dto?:GetTodoTreesDto)
    {
        if(req.user?.id == undefined)
            throw new Error("User id error!");
        return (await this.s_todo.getUserTodoTrees(req.user?.id,dto)).map((todoDto)=>{return todoDtoToSnakeCase(todoDto)});
    }
    @Post()
    @Authorized()
    async postTodo(@Req() req:AuthorizedRequest, @Body() dto:SnakeCaseCreateTodoDto)
    {
        if(req.user?.id == undefined)
            throw new Error("User id error!");
        return await this.s_todo.createTodo(req.user?.id,fromSnakeCaseCreateTodoDto(dto));
    }
    @Get("/:todo_id")
    @Authorized()
    async getTodo(@Req() req:AuthorizedRequest, @Param("todo_id") todoId: number)
    {
        if(req.user?.id == undefined)
            throw new Error("User id error!");
        return todoDtoToSnakeCase(await this.s_todo.getTodoTree(req.user.id,todoId));
    }
    @Patch("/:todo_id")
    @Authorized()
    async patchTodo(@Req() req:AuthorizedRequest, @Param("todo_id") todoId: number,@Body() updateTodoDto:SnakeCaseUpdateTodoDto)
    {
        if(req.user?.id == undefined)
            throw new Error("User id error!");
        await this.s_todo.updateTodo(req.user.id,todoId,fromSnakeCaseUpdateTodoDto(updateTodoDto));
        return "updated";
    }
    @Delete("/:todo_id")
    @Authorized()
    async deleteTodo(@Req() req:AuthorizedRequest, @Param("todo_id") todoId: number)
    {
        if(req.user?.id == undefined)
            throw new Error("User id error!");
        await this.s_todo.deleteTodo(req.user.id,todoId);
        return "removed";
    }


}