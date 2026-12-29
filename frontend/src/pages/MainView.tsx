import { useEffect, useState } from "react";
import TodoNav from "../components/TodoNav";
import type { TodoDto } from "../dtos/Todo.dto";
import { getTodoList } from "../services/todo.service";

export default function MainView()
{
    const [todoList,setTodoList] = useState<TodoDto[]>([]);
    useEffect(()=>{
        async function run()
        {
            try{
              setTodoList(await getTodoList());
            }
            catch(error)
            {

            }
        }
        run();
    },[]);
    return (
    <>
        <div className="flex flex-row h-full w-full">
            <div className="flex flex-col bg-gray-100">
                <div className="p-5 text-2xl font-bold text-green-500 text-center">
                    Todocer
                </div>
                <div>
                    {
                        //Here goes user card
                    }
                </div>
                <div className="grow-1">
                    {<TodoNav todoList={todoList}/>}
                </div>
            </div>
            <div className="grow-1">
                    {
                        //Here goes TaskDetails
                    }
            </div>
        </div>
    </>
    );
}