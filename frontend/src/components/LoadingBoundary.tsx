import { useEffect, useRef, type ReactNode } from "react";
import { TriangleExclamationPoint } from "lucide-react";
interface LoadingBoundaryProps
{
    children:ReactNode;
    loading:boolean;
}
export default function LoadingBoundary({children,loading=false}:LoadingBoundaryProps)
{
    const svg = useRef<SVGSVGElement>(null);
    const path = useRef<SVGPathElement>(null);
    const circles = [
        useRef<SVGCircleElement>(null),
        useRef<SVGCircleElement>(null),
        useRef<SVGCircleElement>(null),
        useRef<SVGCircleElement>(null)
    ];
    let acc=1.2;
    const accDynamic=0.007;
    let offset=0;

    useEffect(()=>{
        try{
           
            function animate() {
                if(path.current==null)
                    return;
                try {
                offset =(offset % (path.current.getTotalLength()-1)) +acc;
                if(acc>0.1 && offset<(path.current.getTotalLength()/2))
                    acc*=1-accDynamic;
                else if(acc<10 && offset>(path.current.getTotalLength()/2))
                {
                    acc*=1+accDynamic;
                }

                let distance=0;
                for(let circle of circles)
                {
                if(circle.current==null)
                    continue;
                const p = path.current.getPointAtLength((offset+(distance*10))%path.current.getTotalLength());
                distance+=acc;
                circle.current.setAttribute("cx", `${p?.x??0}`);
                circle.current.setAttribute("cy", `${p?.y??0}`);
                }
                requestAnimationFrame(animate);
                }
                catch(e)
                {

                }
                }
                animate();
                }
                catch(error)
                {
                
                }
    },[]);
    return (
    <div className="relative h-full w-full " aria-busy={loading}>
        <div className={`bg-gray-400/50 inset-0 absolute z-200 p-4 ${loading?"block":"hidden"}`}>
            <div className="rounded-xl bg-green-500 flex justify-center items-center w-full h-full">
                <div className="text-xl flex justify-center items-center flex-col text-center text-white">
                    <main className="rounded-xl position-absolute inset-0 bg-green-500 width-9/10 height-9/10 m-auto text-white flex text-center flex-col items-center justify-center text-xl">
                        <svg ref={svg} viewBox="0 0 100 60" xmlns="http://www.w3.org/2000/svg">
                           <path ref={path} d="M 40 20 A 15 15 0 1 0 40 40 L 60 20 A 15 15 0 1 1 60 40 Z" stroke="white"  fill="none"  strokeWidth="5"/>
                            <circle ref={circles[0]} cx="40" cy="40" r="2" fill="rgb(25, 203, 25)"></circle>
                            <circle ref={circles[1]} cx="40" cy="40" r="2" fill="rgb(25, 203, 25)"></circle>
                            <circle ref={circles[2]} cx="40" cy="40" r="2" fill="rgb(25, 203, 25)"></circle>
                            <circle ref={circles[3]} cx="40" cy="40" r="2" fill="rgb(25, 203, 25)"></circle>
                        </svg>
                        To zajmie wieczność. Proszę czekać...
                        </main>
                </div>
            </div>
        </div>
        {children}
    </div>
    );
}