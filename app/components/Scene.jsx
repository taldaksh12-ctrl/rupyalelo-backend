import { Canvas } from '@react-three/fiber'
import React, { useRef } from 'react'
import Model from './models/model'
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Scene() {
    const containerRef = useRef(null);
    // This ref holds the scroll value for the shader (1 = rolled, 0 = flat)
    const scrollVal = useRef(1);
    useGSAP(() => {
        gsap.to(scrollVal, {
            current: 0, // Unroll to 0 (flat)
            ease: "none",
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: "bottom top", // Length of the scroll
                scrub: 0.5,
                pin: true,
                markers: true
                
            }
        });
    }, { scope: containerRef });

    return (
        <div ref={containerRef} className=''>
            <Canvas camera={{ position: [-2, 0, 8], fov: 60 }}>
                <ambientLight intensity={0.5} />
                <Model scrollProgress={scrollVal} />
            </Canvas>
        </div>
    )
}