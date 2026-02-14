import React, { useRef } from 'react';
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Slim({ children,scrub=1 }) {
    const scopeRef = useRef(null);
    const boxRef = useRef(null);
    const textRef = useRef(null);

    useGSAP(() => {
    // 1. Kill any existing triggers to prevent duplicates on refresh
    ScrollTrigger.refresh();

    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: scopeRef.current,
            start: "top 95%",   // "top top" is most stable for pinned elements
            end: "+=300",      
            scrub: scrub,           
            invalidateOnRefresh: true, // Forces re-calculation on resize
        }
    });

    tl.fromTo(boxRef.current, 
        { scaleX: 0.3 }, 
        { scaleX: 1, ease: "none" }
    )
    .fromTo(textRef.current, 
        { opacity: 0 }, 
        { opacity: 1 },
        ">"
    );
}, { scope: scopeRef });

    return (
        <div ref={scopeRef} className="h-fit w-fit flex items-center justify-centeroverflow-hidden to-35%">
            <div 
                ref={boxRef} 
                className=" h-full w-full flex items-center justify-center"
                style={{ transform: 'scaleX(0.3)' }} // Initial state
            >{children}
            </div>
        </div>
    );
}