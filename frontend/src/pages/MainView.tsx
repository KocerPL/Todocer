import { useEffect, useRef, useState } from "react";
import TodoNav from "../components/TodoNav";
import type { TodoDto } from "../dtos/Todo.dto";
import { getTodo, getTodoList } from "../services/todo.service";
import ErrorBoundary from "../components/ErrorBoundary";
import LoadingBoundary from "../components/LoadingBoundary";
import AddRootTodoForm from "../components/AddRootTodoForm";
import { useParams } from "react-router-dom";
import TodoDetails from "../components/TodoDetails";

export default function MainView()
{
    const [todoDetailsError,setTodoDetailsError] = useState<string|undefined>(undefined);
    const [todoDetailsLoading,setTodoDetailsLoading] = useState<boolean>(true);
    const [todoNavError,setTodoNavError] = useState<string|undefined>(undefined);
    const [todoNavLoading,setTodoNavLoading] = useState<boolean>(true);
    const [todoList,setTodoList] = useState<TodoDto[]>([]);
    const [selectedTodo,setSelectedTodo] = useState<TodoDto|undefined>(undefined);
    const {todoId} = useParams();
    useEffect(()=>{
        (async ()=>{
            try{
              setTodoList(await getTodoList());
            }
            catch(error)
            {
                setTodoNavError("Error!");
                console.error("error!")
            }
            setTodoNavLoading(false);

            if(todoId==undefined || Number.isNaN(Number.parseInt(todoId)))
                return;
            let todoIdInt = Number.parseInt(todoId);
              setSelectedTodo(todoList.find((todoDto)=>todoDto.id == todoIdInt));
              if(selectedTodo ==undefined)
              {
                try{
                    setSelectedTodo(await getTodo(todoIdInt));
                }
                catch(error)
                {
                    setTodoDetailsError("error");
                }
                
              }
              console.log("loaded!");
              setTodoDetailsLoading(false);
        })();
    },[todoId]);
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
                            <TodoNav todoList={todoList} onRootTodoAddSuccesful={onRootTodoAddSuccesful} selectedTodoId={selectedTodo?.id}/>
                        </LoadingBoundary>
                    </ErrorBoundary>
                </div>
            </div>
            <div className="grow-1">
                <ErrorBoundary error={todoDetailsError}>
                    <LoadingBoundary loading={todoDetailsLoading}>
                    { 
                       selectedTodo==undefined?
                        <div className="w-full h-full flex justify-center items-center">
                            <div className="text-gray-300">
                                Wybierz korzeń TODO z listy
                            </div>
                        </div>
                        :
                        
                        <TodoDetails todo={selectedTodo} depth={0}/>
                           
                    }
                    </LoadingBoundary >
                </ErrorBoundary>
            </div>
        </div>
    </>
    );
}