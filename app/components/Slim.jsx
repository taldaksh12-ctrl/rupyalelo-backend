import React from 'react'
import { useRef, useState } from 'react'
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

export default function Slim() {
    const containerRef = useRef(null);
    const progressRef = useRef(0);
    const [width, setWidth] = useState(40);

    useGSAP(() => {
        gsap.to(progressRef, {
            current: 1,
            ease: "none",
            onUpdate: () => {
                // Map progress 0..1 to width 40%..100%
                const w = 40 + progressRef.current * 60;
                setWidth(w);
            },
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top bottom",
                end: "top top",
                scrub: 0.5,

                // markers: true,
            }
        });
    }, { scope: containerRef });

  return (
    <div 
        ref={containerRef} 
        className='bg-black h-64' 
        style={{ width: `${width}%` }}
    >
    </div>
  )
}
