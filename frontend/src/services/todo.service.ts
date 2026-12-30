import { getApiUrl } from "../config/config";
import { createTodoDtoToSnakeCase, type CreateTodoDto } from "../dtos/CreateTodo.dto.mts";
import { fromSnakeCaseTodoDto, type TodoDto } from "../dtos/Todo.dto";
import { updateTodoDtoToSnakeCase, type UpdateTodoDto } from "../dtos/UpdateTodo.dto.mts";
import { getCurrentUser } from "./current.service";

export async function getTodoList(limit?:number,offset?:number):Promise<TodoDto[]>
{
    const params =new URLSearchParams();
    if(limit!==undefined)
        params.append("limit",limit.toString());
    if(offset!==undefined)
        params.append("offset",offset.toString());
    const response = await fetch(`${getApiUrl()}/todo?${params.toString()}`,{
        credentials: "include"
    });
    if(!response.ok)
    {
        console.error(response);
        throw new Error(`Fetch failed with status code ${response.status}`,{cause:{statusCode:response.status}})
    }
    let rJson = await response.json();
    let todoDtos = [];
    for(let todoDto of rJson)
    {
        todoDtos.push(fromSnakeCaseTodoDto(todoDto));
    }
    return todoDtos;
}
export async function createTodo(createTodoDto:CreateTodoDto):Promise<TodoDto>
{
    const response = await fetch(`${getApiUrl()}/todo`,{
         credentials: "include",
        method:"POST",
        headers:{
            "Content-Type": "application/json",
            "Accept":"application/json"
        },
        body:JSON.stringify(createTodoDtoToSnakeCase(createTodoDto))
    });
    if(!response.ok)
    {
        console.error(response);
        throw new Error(`POST failed with status code ${response.status}`,{cause:{statusCode:response.status}})
    }
    let rJson:number = await response.json();
    return {
        id:rJson,
        title:createTodoDto.title,
        description:createTodoDto.description,
        authorId:(await getCurrentUser()).id,
        childrens:[],
        createdAt:new Date(),
        deadlineAt:createTodoDto.deadlineAt,
        completedAt:createTodoDto.completedAt
    }
}
export async function updateTodo(todoId:number,updateTodoDto:UpdateTodoDto):Promise<UpdateTodoDto>
{
    console.log(updateTodoDtoToSnakeCase(updateTodoDto));
    console.log(JSON.stringify(updateTodoDtoToSnakeCase(updateTodoDto)))
    const response = await fetch(`${getApiUrl()}/todo/${todoId}`,{
        method:"PATCH",
        credentials: "include",
        headers:{
            "Content-Type": "application/json"
        },
        body:JSON.stringify(updateTodoDtoToSnakeCase(updateTodoDto))
    });
    if(!response.ok)
    {
        console.error(response);
        throw new Error(`PATCH failed with status code ${response.status}`,{cause:{statusCode:response.status}})
    }
    return updateTodoDto;
}
export async function getTodo(todoId:number):Promise<TodoDto>
{
    const response = await fetch(`${getApiUrl()}/todo/${todoId}`,{
        credentials: "include"
    });
    if(!response.ok)
    {
        console.error(response);
        throw new Error(`Fetch failed with status code ${response.status}`,{cause:{statusCode:response.status}})
    }
    let rJson = await response.json();
    return fromSnakeCaseTodoDto(rJson);
}
export async function deleteTodo(todoId:number):Promise<void>
{
     const response = await fetch(`${getApiUrl()}/todo/${todoId}`,{
        credentials: "include",
        method:"DELETE",
    });
    if(!response.ok)
    {
        console.error(response);
        throw new Error(`DELETE failed with status code ${response.status}`,{cause:{statusCode:response.status}})
    }
    return;
}