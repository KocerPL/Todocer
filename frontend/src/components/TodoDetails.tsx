import { useEffect, useRef } from "react";
import type { TodoDto } from "../dtos/Todo.dto";
import AddSubTodoForm from "./AddSubTodoForm";
import { LucideCheck, LucideEraser, LucidePen, LucideTrash, LucideX, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import RemoveTodoForm from "./RemoveTodoForm";
import type { UpdateTodoDto } from "../dtos/UpdateTodo.dto.mts";
import { updateTodo } from "../services/todo.service";
import { formatDateTimeForUI } from "../utils/utils";

interface TodoDetailsProps 
{
    todo:TodoDto,
    depth:number,
    onSubTodoAddSuccesful?:(todoDto:TodoDto,idPath:number[])=>void
    onSubTodoRemovalSucceful?:(idPath:number[])=>void
    onSubTodoUpdateSuccesful?:(idPath:number[],newTodoDto:TodoDto)=>void
    onSubTodoAddRequest?:(idPath:number[],targetTodo:TodoDto)=>void
    onSubTodoRemoveRequest?:(idPath:number[],targetTodo:TodoDto)=>void
    onSubTodoEditRequest?:(idPath:number[],targetTodo:TodoDto)=>void
}
export default function TodoDetails({todo,depth,onSubTodoAddSuccesful=()=>{},onSubTodoRemovalSucceful=()=>{},onSubTodoUpdateSuccesful=()=>{},onSubTodoAddRequest=()=>{},onSubTodoRemoveRequest=()=>{},onSubTodoEditRequest=()=>{}}:TodoDetailsProps)
{
    const navigate = useNavigate();
    const textSizes = [
        "text-2xl",
        "text-xl",
        "text-lg",
        "text-base",
        "text-sm",
        "text-xs"
    ];
    const titleTextSize = textSizes[Math.min(depth,textSizes.length-1)];
    const descriptionTextSize =textSizes[Math.min(depth+1,textSizes.length-1)];
    function onSubTodoAddSuccesfulInSubTodo(todoDto:TodoDto,idPath:number[])
    {
        onSubTodoAddSuccesful(todoDto,[todo.id].concat(idPath))
    }
    function onSubTodoRemoveSuccesfulInSubTodo(idPath:number[])
    {
        onSubTodoRemovalSucceful([todo.id].concat(idPath));
    }
    function onSubTodoUpdateSuccesfulInSubTodo(idPath:number[],newTodoDto:TodoDto)
    {
        onSubTodoUpdateSuccesful([todo.id].concat(idPath),newTodoDto);
    }
    async function onDoneClick()
    {
        let time = new Date();
        let updateTodoDto:UpdateTodoDto = {
            completedAt: time
        };
        try{
         await updateTodo(todo.id,updateTodoDto);
         let newTodoDto = 
            {
                ...todo,
                completedAt:time
            };
         onSubTodoUpdateSuccesful([todo.id],newTodoDto);
        }
        catch(error)
        {
            alert("There was an error!");
        }
    }
    async function onCancelDoneClick()
    {
         let updateTodoDto:UpdateTodoDto = {
            completedAt: null
        };
        try{
         await updateTodo(todo.id,updateTodoDto)
         let newTodoDto = {...todo,
            completedAt:undefined
         };
         onSubTodoUpdateSuccesful([todo.id],newTodoDto);
        }
        catch(error)
        {
            alert("There was an error!");
        }
    }
    return (
        
        <div className="w-full h-full p-4 flex flex-col">
            
            <div className={`${titleTextSize} flex flex-row items-center gap-2 font-bold`}>
                <input type="checkbox" onChange={()=>{if(todo.completedAt==undefined) onDoneClick(); else onCancelDoneClick();}} checked={todo.completedAt!=undefined} className="h-full aspect-square hover:cursor-pointer accent-green-500"/> 
                #{todo.id} - {todo.title}
            </div>
                <div className="pl-5 flex flex-col py-1">
                    <div className="flex flex-row gap-1">
                        <button className="bg-blue-500 rounded-lg p-1 hover:bg-blue-400 hover:cursor-pointer" onClick={()=>{navigate(`/${todo.id}`)}} title="Wyświetl todo w nowej karcie"><Search size={24-depth} className="text-white"/></button>
                        <button className="bg-yellow-500 rounded-lg p-1 hover:bg-yellow-400 hover:cursor-pointer" title="Edytuj" onClick={()=>{onSubTodoEditRequest([todo.id],todo)}}><LucidePen size={24-depth}/> </button>
                        <button className="bg-red-500 rounded-lg p-1 hover:bg-red-400 hover:cursor-pointer" onClick={()=>{onSubTodoRemoveRequest([todo.id],todo)}} title="Usuń"><LucideTrash size={24-depth}/></button>
                        {
                            todo.completedAt==undefined?
                            <button className="bg-green-500 rounded-lg p-1 hover:bg-green-400 hover:cursor-pointer" onClick={onDoneClick} title="Oznacz jako ukończony"><LucideCheck size={24-depth}/></button>
                            :
                            <button className="bg-gray-200 rounded-lg p-1 hover:bg-gray-100 hover:cursor-pointer" onClick={onCancelDoneClick} title="Anuluj wykonanie"><LucideX size={24-depth}/></button>
                        }
                    </div>
                        
                    <div  className={`${descriptionTextSize}`}>Opis: </div>
                    <div  className={`${descriptionTextSize} pb-2 whitespace-pre-wrap`}>{todo.description?todo.description:"Brak opisu!"}</div>
                    {todo.deadlineAt!=undefined? <div className={`${descriptionTextSize} text-red` }>Deadline: {formatDateTimeForUI(todo.deadlineAt)}</div>:""}
                    {todo.completedAt!=undefined? <div className={`${descriptionTextSize} text-green-500`}>Ukończono: {formatDateTimeForUI(todo.completedAt)}</div>:""}
                    <div className={`${descriptionTextSize} text-gray`}>Utworzono: {formatDateTimeForUI(todo.createdAt)}</div>
                    <div>
                        <div className={`${descriptionTextSize}`}>Podzadania:</div>
                        <div>
                            <div className="border-l-4 border-gray-400 pl-2">
                            {
                                todo.childrens.length<1?
                                <span className={`${descriptionTextSize} text-yellow-800`}>Brak podzadań!</span>:
                                <div>
                                    {todo.childrens.map((todoDto)=>(
                                        <TodoDetails todo={todoDto} depth={depth+1} key={todoDto.id} onSubTodoAddSuccesful={onSubTodoAddSuccesfulInSubTodo} onSubTodoRemovalSucceful={onSubTodoRemoveSuccesfulInSubTodo} onSubTodoUpdateSuccesful={onSubTodoUpdateSuccesfulInSubTodo}
                                        onSubTodoAddRequest={(idPath,targetTodo)=>{onSubTodoAddRequest([todo.id].concat(idPath),targetTodo)}}
                                        onSubTodoEditRequest={(idPath,targetTodo)=>{onSubTodoEditRequest([todo.id].concat(idPath),targetTodo)}}
                                        onSubTodoRemoveRequest={(idPath,targetTodo)=>{onSubTodoRemoveRequest([todo.id].concat(idPath),targetTodo)}}/>
                                    ))}
                                </div>
                            }
                            </div>
                            <div>
                                <button className={`${descriptionTextSize} p-2 rounded-xl bg-green-500 hover:bg-green-400 hover:cursor-pointer`} onClick={()=>{onSubTodoAddRequest([todo.id],todo)}}>
                                    Dodaj podzadanie
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
        </div>
    )
}