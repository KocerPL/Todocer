import { useEffect, useRef } from "react";
import type { TodoDto } from "../dtos/Todo.dto";
import AddSubTodoForm from "./AddSubTodoForm";
import { LucideCheck, LucideEraser, LucidePen, LucideTrash, LucideX, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import RemoveTodoForm from "./RemoveTodoForm";
import type { UpdateTodoDto } from "../dtos/UpdateTodo.dto.mts";
import { updateTodo } from "../services/todo.service";

interface TodoDetailsProps 
{
    todo:TodoDto,
    depth:number,
    onSubTodoAddSuccesful?:(todoDto:TodoDto,idPath:number[])=>void
    onSubTodoRemovalSucceful?:(idPath:number[])=>void
    onSubTodoUpdateSuccesful?:(idPath:number[],newTodoDto:TodoDto)=>void
}
export default function TodoDetails({todo,depth,onSubTodoAddSuccesful=()=>{},onSubTodoRemovalSucceful=()=>{},onSubTodoUpdateSuccesful=()=>{}}:TodoDetailsProps)
{
    const navigate = useNavigate();
    const addSubTodoDialog = useRef<HTMLDialogElement>(null);
    const removeDialog = useRef<HTMLDialogElement>(null);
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
    function onAddSubTodoClick()
    {
        addSubTodoDialog.current?.showModal();
    }
    function onRemoveClick()
    {
        removeDialog.current?.showModal();
    }
    function onSubTodoAddSuccesfulUsingDialog(todoDto:TodoDto)
    {
        addSubTodoDialog.current?.close();
        onSubTodoAddSuccesful(todoDto,[todo.id]);
    }
    function onRemoveSuccesfulUsingDialog()
    {
        removeDialog.current?.close();
        onSubTodoRemovalSucceful([todo.id])
    }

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
         await updateTodo(todo.id,updateTodoDto)
         let newTodoDto = todo;
         newTodoDto.completedAt = time;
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
         let newTodoDto = todo;
         newTodoDto.completedAt = undefined;
         onSubTodoUpdateSuccesful([todo.id],newTodoDto);
        }
        catch(error)
        {
            alert("There was an error!");
        }
    }
    useEffect(()=>{

    },[todo]);
    return (
        
        <div className="w-full h-full p-4 flex flex-col">
            <dialog  ref={addSubTodoDialog} className="m-auto p-4 rounded-xl">
                 <AddSubTodoForm parentTodo={todo} onCancelClick={()=>{addSubTodoDialog.current?.close()}} onAddSuccesful={onSubTodoAddSuccesfulUsingDialog}/>
            </dialog>
            <dialog ref={removeDialog} className="m-auto p-4 rounded-xl">
                <RemoveTodoForm todo={todo} onCancel={()=>{removeDialog.current?.close()}} onRemoveSuccesful={onRemoveSuccesfulUsingDialog}/>
            </dialog>
            <div className={`${titleTextSize} flex flex-row items-center gap-2 font-bold`}>
                <input type="checkbox" checked={todo.completedAt!=undefined} className="h-full aspect-square"/> 
                #{todo.id} - {todo.title}
            </div>
                <div className="pl-5 flex flex-col py-1">
                    <div className="flex flex-row gap-1">
                        <button className="bg-blue-500 rounded-lg p-1 hover:bg-blue-400 hover:cursor-pointer" onClick={()=>{navigate(`/${todo.id}`)}} title="Wyświetl todo w nowej karcie"><Search size={24-depth} className="text-white"/></button>
                        <button className="bg-yellow-500 rounded-lg p-1 hover:bg-yellow-400 hover:cursor-pointer" title="Edytuj"><LucidePen size={24-depth}/> </button>
                        <button className="bg-red-500 rounded-lg p-1 hover:bg-red-400 hover:cursor-pointer" onClick={onRemoveClick} title="Usuń"><LucideTrash size={24-depth}/></button>
                        {
                            todo.completedAt==undefined?
                            <button className="bg-green-500 rounded-lg p-1 hover:bg-green-400 hover:cursor-pointer" onClick={onDoneClick} title="Oznacz jako ukończony"><LucideCheck size={24-depth}/></button>
                            :
                            <button className="bg-gray-200 rounded-lg p-1 hover:bg-gray-100 hover:cursor-pointer" onClick={onCancelDoneClick} title="Anuluj wykonanie"><LucideX size={24-depth}/></button>
                        }
                    </div>
                        
                    <div  className={`${descriptionTextSize}`}>Opis: {todo.description?todo.description:"Brak opisu!"}</div>
                    {todo.deadlineAt!=undefined? <div className={`${descriptionTextSize} text-red` }>Deadline: {todo.deadlineAt.toString().replace('T',' ').replace('Z',' ')}</div>:""}
                    {todo.completedAt!=undefined? <div className={`${descriptionTextSize} text-green-500`}>Ukończono: {todo.completedAt.toString().replace('T',' ').replace('Z',' ')}</div>:""}
                    <div className={`${descriptionTextSize} text-gray`}>Utworzono: {todo.createdAt.toString().replace('T',' ').replace('Z',' ')}</div>
                    <div>
                        <div className={`${descriptionTextSize}`}>Podzadania:</div>
                        <div className="pl-3 ">
                            <div className="border-l-4 border-gray-400 pl-2">
                            {
                                todo.childrens.length<1?
                                "Brak podzadań!":
                                <div>
                                    {todo.childrens.map((todoDto)=>(
                                        <TodoDetails todo={todoDto} depth={depth+1} key={todoDto.id} onSubTodoAddSuccesful={onSubTodoAddSuccesfulInSubTodo} onSubTodoRemovalSucceful={onSubTodoRemoveSuccesfulInSubTodo} onSubTodoUpdateSuccesful={onSubTodoUpdateSuccesfulInSubTodo}/>
                                    ))}
                                </div>
                            }
                            </div>
                            <div>
                                <button className={`${descriptionTextSize} p-2 rounded-xl bg-green-500 hover:bg-green-400 hover:cursor-pointer`} onClick={onAddSubTodoClick}>
                                    Dodaj podzadanie
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
        </div>
    )
}