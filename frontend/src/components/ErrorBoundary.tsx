import type { ReactNode } from "react";
import { TriangleExclamationPoint } from "lucide-react";
interface ErrorBoundaryProps
{
    children:ReactNode;
    error?:string;
}
export default function ErrorBoundary({children,error}:ErrorBoundaryProps)
{
    return (
    <div className="relative h-full w-full">
        { error?
        <div className="inset-0 absolute z-200 p-4 bg-gray-400/50">
            <div className="rounded-xl bg-red-500 flex justify-center items-center w-full h-full">
                <div className="text-xl flex justify-center items-center flex-col text-center text-white">
                    <TriangleExclamationPoint/>
                    Wystąpił błąd!
                </div>
            </div>
        </div>:""
        }
        {children}
    </div>
    );
}