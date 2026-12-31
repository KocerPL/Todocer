import { useRef, useState } from "react";
import type { TodoDto } from "../dtos/Todo.dto";
import { createTodo, updateTodo } from "../services/todo.service";
import type { CreateTodoDto } from "../dtos/CreateTodo.dto.mts";
import { formatDateTimeForUI } from "../utils/utils";
import type { UpdateTodoDto } from "../dtos/UpdateTodo.dto.mts";

interface EditSubTodoFormProps
{
    onCancelClick?:()=>void,
    onEditSuccesful?:(todoDto:TodoDto)=>void,
    targetTodo:TodoDto
}
export default function EditSubTodoForm({onCancelClick=()=>{},onEditSuccesful=()=>{},targetTodo}:EditSubTodoFormProps)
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
        try{
            const deadline = deadlineInput.current.value? new Date(deadlineInput.current.value):undefined
            let uTodoDto:UpdateTodoDto ={
                title:titleInput.current.value==targetTodo.title?undefined:titleInput.current.value,
                description:descriptionTextArea.current.value==targetTodo.description?undefined:descriptionTextArea.current.value,
                deadlineAt:deadline?.getTime()==targetTodo.deadlineAt?.getTime()?undefined:deadline
            }
            await updateTodo(targetTodo.id,uTodoDto);
            onEditSuccesful({...targetTodo,
                ...(uTodoDto.title!==undefined&&{title:uTodoDto.title}),
                ...(uTodoDto.description!=null&& {description:uTodoDto.description}),
                ...(uTodoDto.deadlineAt!=null&&{deadlineAt:uTodoDto.deadlineAt})});

        }
        catch(error)
        {
            alert("Wystąpił błąd!");
            console.error(error);
        }
    }
    return (
        <form key={targetTodo.id} className="flex flex-col p-3 gap-3" onSubmit={handleSubmit}>
            <div>Edytuj TODO:</div>
             <div className="flex flex-col gap-1"> 
                <div className="text-xs text-gray-500 ">Edytowane TODO:</div>
                <div><input ref={titleInput} type="text" className="rounded-xl p-1 text-gray-500 border-2" disabled={true} value={`#${targetTodo.id} - ${targetTodo.title}`} /></div>
            </div>
            <div className="flex flex-col gap-1"> 
                <div className="text-xs text-gray-500 ">Tytuł Todo<span title="Wymagane!" className="text-red-600">*</span> : </div>
                <div><input  ref={titleInput} type="text" className="rounded-xl p-1 text-black border-2" defaultValue={targetTodo.title}/></div>
                {titleError?<div className="text-xs text-red-500">{titleError}</div>:""}
            </div>
            <div className="flex flex-col gap-1"> 
                <div className="text-xs text-gray-500">Opis Todo:</div>
                <div><textarea ref={descriptionTextArea} className="field-sizing-content w-full rounded-xl p-1 text-black border-2" defaultValue={targetTodo.description}/></div>
            </div>
            <div className="flex flex-col gap-1">
                <div className="text-xs text-gray-500">Deadline: </div>
                <div><input ref={deadlineInput} className="rounded-xl p-1 text-black border-2 w-0 min-w-full" type="datetime-local" defaultValue={targetTodo.deadlineAt?formatDateTimeForUI(targetTodo.deadlineAt):undefined}/></div>
            </div>
            <div className="flex flex-row gap-2">
                <button type="submit" className="grow-1 rounded-xl bg-yellow-500 hover:bg-yellow-400 hover:cursor-pointer">Edytuj</button>
                <button type="button" className="grow-1 rounded-xl bg-gray-200 hover:bg-gray-100 hover:cursor-pointer" onClick={onCancelClick}>Anuluj</button> </div>
        </form>
    )
}