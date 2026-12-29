import type { TodoDto } from "../dtos/Todo.dto";
import {Plus} from "lucide-react";
interface TodoNavProps
{
    todoList:TodoDto[]
}
export default function TodoNav({todoList}:TodoNavProps)
{
    return (
        <div className="flex flex-col gap-3 h-full">
            <nav className="grow-1 flex p-2 gap-2">
            {
                todoList.length<1?(<div className="w-0 min-w-full p-3">Nie ma żadnych zadań do wykonania, wakacje :)</div>):""
            }
            {todoList.map(todo=>(
                <button key={todo.id} className="text-center h-min bg-gray-200 w-full rounded-lg p-1 hover:bg-green-200 hover:cursor-pointer">#{todo.title}</button>
            ))}
            </nav>
            <div className="p-3">
                <button className="bg-green-300 hover:bg-green-400 hover:cursor-pointer rounded-lg p-2 flex flex-row transition duration-300"><Plus className="inline"/> Dodaj TODO</button>
            </div>
        </div>
    )
}