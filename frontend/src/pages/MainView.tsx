import { useEffect, useRef, useState } from "react";
import TodoNav from "../components/TodoNav";
import type { TodoDto } from "../dtos/Todo.dto";
import { getTodo, getTodoList } from "../services/todo.service";
import ErrorBoundary from "../components/ErrorBoundary";
import LoadingBoundary from "../components/LoadingBoundary";
import { useNavigate, useParams } from "react-router-dom";
import TodoDetails from "../components/TodoDetails";
import AddSubTodoForm from "../components/AddSubTodoForm";
import RemoveTodoForm from "../components/RemoveTodoForm";
import EditSubTodoForm from "../components/EditTodoForm";

export default function MainView()
{
    const [todoDetailsError,setTodoDetailsError] = useState<string|undefined>(undefined);
    const [todoDetailsLoading,setTodoDetailsLoading] = useState<boolean>(true);
    const [todoNavError,setTodoNavError] = useState<string|undefined>(undefined);
    const [todoNavLoading,setTodoNavLoading] = useState<boolean>(true);
    const [todoList,setTodoList] = useState<TodoDto[]>([]);
    const [selectedTodo,setSelectedTodo] = useState<TodoDto|undefined>(undefined);
    const [targetTodo,setTargetTodo] = useState<TodoDto>({id:-1,title:"ERROR!!!",description:"ERROR!",createdAt:new Date(),childrens:[],authorId:-1});
    const [targetIdPath,setTargetIdPath] = useState<number[]>([]);
    const removeSubTodoDialog = useRef<HTMLDialogElement>(null);
    const addSubTodoDialog = useRef<HTMLDialogElement>(null);
    const editSubTodoDialog =useRef<HTMLDialogElement>(null);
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
            {
                setTodoDetailsLoading(false);
                return;
            }
                let todoIdInt = Number.parseInt(todoId);
                let foundTodo = todoList.find((todoDto)=>todoDto.id == todoIdInt);
              if(foundTodo ==undefined)
              {
                try{
                    setSelectedTodo(await getTodo(todoIdInt));
                }
                catch(error)
                {
                    setTodoDetailsError("error");
                }
                
              }
              else
              {
                setSelectedTodo(foundTodo);
              }
              setTodoDetailsLoading(false);
        })();
        console.log("UPDATE!");
    },[todoId]);
    function removeTodoAtPath(todo:TodoDto,idPath:number[]):TodoDto
    {
        if(idPath.length==0)
            return todo;

        if(idPath.length==1)
        {
            return { ...todo, childrens:todo.childrens.filter(todo=> todo.id!==idPath[0])};
        }
        return {...todo,childrens: todo.childrens.map(todoChild =>{
            if(todoChild.id!==idPath[0])
                return todoChild;
            
            return removeTodoAtPath(
               todoChild,
               idPath.slice(1))
        })};
    }
    function addTodoAtPath(todo:TodoDto,idPath:number[],newTodo:TodoDto):TodoDto
    {
        if(idPath.length==0)
            return {...todo,childrens:todo.childrens.concat([newTodo])};
        return {
            ...todo, 
            childrens:todo.childrens.map(todoChild =>{
            if(todoChild.id!==idPath[0])
                return todoChild;

            return addTodoAtPath(
                    todoChild,
                    idPath.slice(1),newTodo)
        })};
    }
    function updateTodoAtPath(todo:TodoDto,idPath:number[],newTodo:TodoDto):TodoDto
    {
        if(idPath.length==0)
            return newTodo;
        return {
            ...todo,
        
        childrens:todo.childrens.map(todoChild =>{
            if(todoChild.id!==idPath[0])
                return todoChild;
            return updateTodoAtPath(todoChild,idPath.slice(1),newTodo)
        })
        };
    }
    function tryFindAndUpdateTodoInForest(todos:TodoDto[],newTodo:TodoDto):TodoDto[]
    {
        return todos.map(todo =>{
            if(todo.id!==newTodo.id)
                return {
                    ...todo,
                    childrens:tryFindAndUpdateTodoInForest(todo.childrens,newTodo)
                    }
            return newTodo;
        });
    }
    function onSubTodoAddSuccesful(todoDto:TodoDto,idPath:number[])
    {
        if(selectedTodo==undefined)
            return;
        const newTree = addTodoAtPath(selectedTodo,idPath.slice(1),todoDto);
        
        setSelectedTodo(newTree)
        setTodoList(tlPrev => tryFindAndUpdateTodoInForest(tlPrev,newTree));
    }
    function onSubTodoRemoveSuccesful(idPath:number[])
    {
        if(selectedTodo==undefined)
                return;
         if(idPath.length==1)
        {
            setSelectedTodo(undefined);
            setTodoList(tlPrev=> tlPrev.filter(todo=>idPath[0]!=todo.id));
            return;
        }
        const newTree = removeTodoAtPath(selectedTodo,idPath.slice(1));
        setSelectedTodo(newTree)
        setTodoList(tlPrev => tryFindAndUpdateTodoInForest(tlPrev,newTree));
        
    }
    function onSubTodoUpdateSuccesful(idPath:number[],newTodoDto:TodoDto)
    {
        if(selectedTodo==undefined)
            return;
        const newTree = updateTodoAtPath(selectedTodo,idPath.slice(1),newTodoDto);
        setSelectedTodo(newTree)        
        setTodoList(tlPrev => tryFindAndUpdateTodoInForest(tlPrev,newTree));
    }
    function onSubTodoAddRequest(idPath:number[],target:TodoDto)
    {
        setTargetIdPath(idPath);
        setTargetTodo(target);
        addSubTodoDialog.current?.showModal();
    }
    function onSubTodoRemoveRequest(idPath:number[],target:TodoDto)
    {
        setTargetIdPath(idPath);
        setTargetTodo(target);
        removeSubTodoDialog.current?.showModal();
    }
    function onSubTodoEditRequest(idPath:number[],target:TodoDto)
    {
        setTargetIdPath(idPath);
        setTargetTodo(target);
        editSubTodoDialog.current?.showModal();
    }
    function onRootTodoAddSuccesful(todoDto:TodoDto)
    {
        setTodoList(todoList.concat([todoDto]));
    }
    return (
    <>
        <dialog  ref={addSubTodoDialog} className="m-auto p-4 rounded-xl">
             <AddSubTodoForm parentTodo={targetTodo} onCancelClick={()=>{addSubTodoDialog.current?.close()}} onAddSuccesful={(newTodo)=>{onSubTodoAddSuccesful(newTodo,targetIdPath);addSubTodoDialog.current?.close()}}/>
        </dialog>
        <dialog ref={removeSubTodoDialog} className="m-auto p-4 rounded-xl">
            <RemoveTodoForm todo={targetTodo} onCancel={()=>{removeSubTodoDialog.current?.close()}} onRemoveSuccesful={()=>{onSubTodoRemoveSuccesful(targetIdPath);removeSubTodoDialog.current?.close()}}/>
        </dialog>
        <dialog ref={editSubTodoDialog} className="m-auto p-4 rounded-xl">
            <EditSubTodoForm targetTodo={targetTodo} onCancelClick={()=>{{editSubTodoDialog.current?.close()}}} onEditSuccesful={(todoDto)=>{onSubTodoUpdateSuccesful(targetIdPath,todoDto); editSubTodoDialog.current?.close()}}/>
        </dialog>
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
            <div className="grow-1 overflow-y-auto h-full">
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
                        
                        <TodoDetails todo={selectedTodo} depth={0} 
                            onSubTodoAddSuccesful={onSubTodoAddSuccesful} 
                            onSubTodoRemovalSucceful={onSubTodoRemoveSuccesful}
                            onSubTodoUpdateSuccesful={onSubTodoUpdateSuccesful}
                            onSubTodoAddRequest={onSubTodoAddRequest}
                            onSubTodoEditRequest={onSubTodoEditRequest}
                            onSubTodoRemoveRequest={onSubTodoRemoveRequest}/>
                           
                    }
                    </LoadingBoundary >
                </ErrorBoundary>
            </div>
        </div>
    </>
    );
}