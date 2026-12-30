import { useEffect, useRef, useState } from "react";
import TodoNav from "../components/TodoNav";
import type { TodoDto } from "../dtos/Todo.dto";
import { getTodoList } from "../services/todo.service";
import ErrorBoundary from "../components/ErrorBoundary";
import LoadingBoundary from "../components/LoadingBoundary";
import AddRootTodoForm from "../components/AddRootTodoForm";

export default function MainView()
{
    const [todoNavError,setTodoNavError] = useState<string|undefined>(undefined);
    const [todoNavLoading,setTodoNavLoading] = useState<boolean>(true);
    const [todoList,setTodoList] = useState<TodoDto[]>([]);
    
    
    useEffect(()=>{
        async function run()
        {
            try{
              setTodoList(await getTodoList());
            }
            catch(error)
            {
                setTodoNavError("Error!");
                console.error("error!")
            }
            setTodoNavLoading(false);
        }
        run();
    },[]);
    function onRootTodoAddSuccesful(todoDto:TodoDto)
    {
        setTodoList(todoList.concat([todoDto]));
    }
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
                    <ErrorBoundary error={todoNavError}>
                        <LoadingBoundary loading={todoNavLoading}>
                            <TodoNav todoList={todoList} onRootTodoAddSuccesful={onRootTodoAddSuccesful}/>
                        </LoadingBoundary>
                    </ErrorBoundary>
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