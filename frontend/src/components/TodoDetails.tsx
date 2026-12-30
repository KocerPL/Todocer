import type { TodoDto } from "../dtos/Todo.dto";

interface TodoDetailsProps 
{
    todo:TodoDto,
    depth:number
}
export default function TodoDetails({todo,depth}:TodoDetailsProps)
{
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
    return (
        <div className="w-full h-full p-4 flex flex-col">
            <div className={`${titleTextSize}`}>TODO: {todo.title}</div>
                <div className="pl-5">
                    <div  className={`${descriptionTextSize}`}>Opis: {todo.description?todo.description:"Brak opisu!"}</div>
                    {todo.deadlineAt!=undefined? <div className={`${descriptionTextSize} text-red` }>Deadline: {todo.deadlineAt.toString()}</div>:""}
                    <div className={`${descriptionTextSize} text-gray`}>Utworzono: {todo.createdAt.toString()}</div>
                    <div>
                        <div className={`${descriptionTextSize}`}>Do zrobienia:</div>
                        <div className="pl-5">
                            {
                                todo.childrens.length<1?
                                "Brak podzadań!":
                                <div></div>
                            }
                        </div>
                    </div>
                </div>
        </div>
    )
}