import { useEffect, useRef } from "react";
import type { TodoDto } from "../dtos/Todo.dto";
import AddSubTodoForm from "./AddSubTodoForm";
import { LucidePen, LucideTrash, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import RemoveTodoForm from "./RemoveTodoForm";

interface TodoDetailsProps 
{
    todo:TodoDto,
    depth:number,
    onSubTodoAddSuccesful?:(todoDto:TodoDto,idPath:number[])=>void
    onSubTodoRemovalSucceful?:(idPath:number[])=>void
}
export default function TodoDetails({todo,depth,onSubTodoAddSuccesful=()=>{},onSubTodoRemovalSucceful=()=>{}}:TodoDetailsProps)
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
            <div className={`${titleTextSize} flex flex-row items-center gap-2 font-bold`}><input type="checkbox" defaultChecked={todo.completedAt!=undefined} className="h-full aspect-square hover:cursor-pointer"/> TODO: {todo.title}</div>
                <div className="pl-5 flex flex-col py-1">
                    <div className="flex flex-row gap-1">
                        <button className="bg-blue-500 rounded-lg p-1 hover:bg-blue-400 hover:cursor-pointer" onClick={()=>{navigate(`/${todo.id}`)}} title="Wyświetl todo w nowej karcie"><Search size={24-depth} className="text-white"/></button>
                        <button className="bg-yellow-500 rounded-lg p-1 hover:bg-yellow-400 hover:cursor-pointer"><LucidePen size={24-depth}/> </button>
                        <button className="bg-red-500 rounded-lg p-1 hover:bg-red-400 hover:cursor-pointer" onClick={onRemoveClick}><LucideTrash size={24-depth}/></button>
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
                                        <TodoDetails todo={todoDto} depth={depth+1} key={todoDto.id} onSubTodoAddSuccesful={onSubTodoAddSuccesfulInSubTodo} onSubTodoRemovalSucceful={onSubTodoRemoveSuccesfulInSubTodo}/>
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