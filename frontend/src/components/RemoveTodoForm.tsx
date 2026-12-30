import type { TodoDto } from "../dtos/Todo.dto"
import { deleteTodo } from "../services/todo.service";

export interface RemoveTodoFormProps
{
    todo:TodoDto,
    onRemoveSuccesful?:()=>void,
    onCancel?:()=>void
}
export default function RemoveTodoForm({todo,onRemoveSuccesful=()=>{},onCancel=()=>{}}:RemoveTodoFormProps){
    async function onRemoveClick()
    {
        try{
            await deleteTodo(todo.id);
            onRemoveSuccesful();
        }
        catch(error)
        {
            alert("Wystąpił błąd!");
            console.error(error);
            return;
        }

    }
    return (
        <form className="flex flex-col gap-3">
            <div>Czy napewno chcesz usunąć <span className="font-bold"> # {todo.id} - {todo.title}</span> ?</div>
            {todo.childrens.length>0?<div>Usunięcie zadanie usunie wszystkie podzadania!</div>:""}
            <div className="flex flex-row justify-end gap-2">
                <button className="bg-red-500 rounded-xl p-2 hover:bg-red-400 hover:cursor-pointer" type="button" onClick={onRemoveClick}>Usuń</button>
            <button className="bg-gray-200 rounded-xl p-2 hover:bg-gray-100 hover:cursor-pointer" type="button" onClick={onCancel}>Anuluj</button></div>
        </form>
    )
}