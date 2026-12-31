import { useRef, useState } from "react";
import type { TodoDto } from "../dtos/Todo.dto";
import { createTodo } from "../services/todo.service";
import type { CreateTodoDto } from "../dtos/CreateTodo.dto.mts";

interface AddSubTodoFormProps
{
    onCancelClick?:()=>void,
    onAddSuccesful?:(todoDto:TodoDto)=>void,
    parentTodo:TodoDto
}
export default function AddSubTodoForm({onCancelClick=()=>{},onAddSuccesful=()=>{},parentTodo}:AddSubTodoFormProps)
{
    const titleInput = useRef<HTMLInputElement>(null);
    const descriptionTextArea = useRef<HTMLTextAreaElement>(null);
    const deadlineInput = useRef<HTMLInputElement>(null);
    const [titleError,setTitleError] = useState<string|undefined>(undefined);
    async function handleSubmit(event:React.SubmitEvent<HTMLFormElement>)
    {
        event.preventDefault();
        if(titleInput.current == null || descriptionTextArea.current ==null || deadlineInput.current ==null)
            return;
        if(titleInput.current.value.length<1)
        {
            setTitleError("Za krótki tytuł!");
            return;
        }
        try{
            let cTodoDto:CreateTodoDto = {
                parentTaskId:parentTodo.id,
                title:titleInput.current?.value,
                description:descriptionTextArea.current.value.length>0?descriptionTextArea.current.value:undefined,
                deadlineAt:deadlineInput.current.value?new Date(deadlineInput.current.value):undefined
            };
            let todoDto = await createTodo(cTodoDto);
            onAddSuccesful(todoDto);
        }
        catch(error)
        {
            alert("Wystąpił błąd!");
            console.error(error);
        }
    }
    return (
        <form className="flex flex-col p-3 gap-3" onSubmit={handleSubmit}>
            <div>Dodaj nowe TODO podrzędne</div>
             <div className="flex flex-col gap-1"> 
                <div className="text-xs text-gray-500 ">Nadrzędne TODO:</div>
                <div><input ref={titleInput} type="text" className="rounded-xl p-1 text-gray-500 border-2" disabled={true} value={`#${parentTodo.id} - ${parentTodo.title}`} /></div>
            </div>
            <div className="flex flex-col gap-1"> 
                <div className="text-xs text-gray-500 ">Tytuł Todo<span title="Wymagane!" className="text-red-600">*</span> : </div>
                <div><input ref={titleInput} type="text" className="rounded-xl p-1 text-black border-2" placeholder="Wpisz tytuł..."/></div>
                {titleError?<div className="text-xs text-red-500">{titleError}</div>:""}
            </div>
            <div className="flex flex-col gap-1"> 
                <div className="text-xs text-gray-500">Opis Todo:</div>
                <div><textarea ref={descriptionTextArea} className="field-sizing-content w-full rounded-xl p-1 text-black border-2" placeholder="Wpisz opis..."/></div>
            </div>
            <div className="flex flex-col gap-1">
                <div className="text-xs text-gray-500">Deadline: </div>
                <div><input ref={deadlineInput} className="rounded-xl p-1 text-black border-2 w-0 min-w-full" type="datetime-local"/></div>
            </div>
            <div className="flex flex-row gap-2">
                <button type="submit" className="grow-1 rounded-xl bg-green-500 hover:bg-green-400 hover:cursor-pointer">Dodaj</button>
                <button type="button" className="grow-1 rounded-xl bg-gray-200 hover:bg-gray-100 hover:cursor-pointer" onClick={onCancelClick}>Anuluj</button> </div>
        </form>
    )
}