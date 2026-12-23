import { todo } from "node:test";
import type { CreateTodoDto } from "../dto/CreateTodo.dto.mjs";
import type { TodoRepository } from "../repositories/Todo.repository.mjs";
import type { Config } from "../config.mjs";
import type { GetTodoTreesDto } from "../dto/GetTodoTrees.dto.mjs";
import type { TodoDto } from "../dto/Todo.dto.mjs";
import type { TodoModel } from "../models/Todo.model.mjs";
import type { UpdateTodoDto } from "../dto/UpdateTodo.dto.mjs";
import { NotTaskAuthorError } from "../errors/NotTaskAuthorError.mjs";
import { TaskNotFoundError } from "../errors/TaskNotFoundError.mjs";
import { TaskCycleError } from "../errors/TaskCycleError.mjs";

export class TodoService
{
    constructor( private readonly r_todo:TodoRepository,private readonly config:Config)
    {}
    async createTodo(userId:number,todoDto:CreateTodoDto)
    {
        if(todoDto.parentTaskId!=null && !await this.r_todo.hasTodo(todoDto.parentTaskId))
            throw new TaskNotFoundError(todoDto.parentTaskId);
        if(todoDto.parentTaskId!=null)
            if(!await this.r_todo.isAuthorOfTodo(userId,todoDto.parentTaskId))
                throw new NotTaskAuthorError(todoDto.parentTaskId);
        const id =await this.r_todo.createTodo({
            authorId:userId,
            title:todoDto.title,
            description:todoDto.description,
            parentTaskId:todoDto.parentTaskId,
            deadlineAt:todoDto.deadlineAt,
            completedAt:todoDto.completedAt
        })
        return id;
    }
    private recurseTodo(todoModel:TodoModel):TodoDto
    {
        let todoDto:TodoDto = {
            id:todoModel.id,
            title:todoModel.title,
            description:todoModel.description,
            authorId:todoModel.authorId,
            createdAt:todoModel.createdAt,
            deadlineAt:todoModel.deadlineAt,
            completedAt:todoModel.completedAt,
            childrens:[]
        };
        for(let childTodo of todoModel.childrens)
            todoDto.childrens.push(this.recurseTodo(childTodo));
        return todoDto;
    }
    async getUserTodoTrees(userId:number,dto?:GetTodoTreesDto):Promise<TodoDto[]>
    {
        let todoDtos:TodoDto[] = [];
        if(dto?.limit!=undefined&& dto.limit<=0)
            return [];
        const todos =await  this.r_todo.listUserTodoTrees(userId,Math.min( dto?.limit??this.config.todo.defaultListLimit,this.config.todo.maxListLimit),dto?.offset??0);
        for(let todo of todos)
        {
            todoDtos.push(this.recurseTodo(todo));
        }
        return todoDtos;
    }
    async getTodoTree(userId:number,todoId:number):Promise<TodoDto>
    {
        if(!await this.r_todo.isAuthorOfTodo(userId,todoId))
            throw new NotTaskAuthorError(todoId);
        const todo = await this.r_todo.tryGetTodoTree(todoId);
        if(todo==undefined)
            throw new Error("There is no todo with this id!");
        return this.recurseTodo(todo); 
    }
    async deleteTodo(userId:number,todoId:number):Promise<void>
    {
         if(!await this.r_todo.isAuthorOfTodo(userId,todoId))
            throw new NotTaskAuthorError(todoId);
        await this.r_todo.deleteTodo(todoId);
    }
    async updateTodo(userId:number,todoId:number,updateTodoDto:UpdateTodoDto)
    {
        if(!await this.r_todo.isAuthorOfTodo(userId,todoId))
            throw new NotTaskAuthorError(todoId);
        if(updateTodoDto.parentTaskId!=null)
        {
            if(!await this.r_todo.isAuthorOfTodo(userId,updateTodoDto.parentTaskId))
                throw new NotTaskAuthorError(todoId);
            let ancestorIds =await this.r_todo.getTodoAncestorsIds(todoId);
            if(ancestorIds.filter(id=> id==updateTodoDto.parentTaskId).length>0)
                throw new TaskCycleError(todoId,updateTodoDto.parentTaskId);
        }
        await this.r_todo.updateTodo(todoId,updateTodoDto);
    }
}