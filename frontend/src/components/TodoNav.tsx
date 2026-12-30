import type { TodoDto } from "../dtos/Todo.dto";
import {Plus} from "lucide-react";
import AddRootTodoForm from "./AddRootTodoForm";
import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
interface TodoNavProps
{
    todoList:TodoDto[],
    onRootTodoAddSuccesful?:(todoDto:TodoDto)=>void,
    selectedTodoId:number|undefined
}
export default function TodoNav({todoList,onRootTodoAddSuccesful=()=>{},selectedTodoId}:TodoNavProps)
{
    const navigate = useNavigate();
    const addRootTodoDialog = useRef<HTMLDialogElement>(null);
    const addRootTodoButton = useRef<HTMLButtonElement>(null);
    useEffect(()=>{
        addRootTodoButton.current?.addEventListener("click",()=>{
            addRootTodoDialog.current?.showModal();
        });
    },[selectedTodoId]);
    function onRootTodoAddSuccesfulInner(todoDto:TodoDto)
    {
        addRootTodoDialog.current?.close();
        onRootTodoAddSuccesful(todoDto);
    }
    return (
        
        <div className="flex flex-col gap-3 h-full">
            <dialog ref={addRootTodoDialog} className="m-auto p-4 rounded-xl">
                <AddRootTodoForm onCancelClick={()=>{ addRootTodoDialog.current?.close()}} onAddSuccesful={onRootTodoAddSuccesfulInner}/>
            </dialog>
            <nav className="grow-1 flex p-2 gap-2 flex-col scroll-y-auto">
            {
                todoList.length<1?(<div className="w-0 min-w-full p-3">Nie ma żadnych zadań do wykonania, wakacje :)</div>):""
            }
            {todoList.map(todo=>(
                <button key={todo.id} onClick={()=>{navigate(`/${todo.id}`)}} className={`text-center h-min  w-full rounded-lg p-1 px-2  flex flex-row justify-between gap-2 px-3 ${selectedTodoId==todo.id?"bg-white hover:bg-white hover:cursor-default":"bg-gray-200 hover:bg-green-200 hover:cursor-pointer"}`}><div>#{todo.id} - {todo.title}</div> <input type="checkbox" checked={todo.completedAt!=undefined}/></button>
            ))}
            </nav>
            <div className="p-3">
                <button ref={addRootTodoButton} className={`bg-green-500 hover:bg-green-400 hover:cursor-pointer rounded-lg p-2 flex flex-row transition duration-300 `}><Plus className="inline"/> Dodaj TODO</button>
            </div>
        </div>
    )
}