import { Canvas } from '@react-three/fiber'
import React,{useRef} from 'react'
import Model from './models/model'
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

export default function Scene() {
    const containerRef = useRef(null);
    const videoRef = useRef(null);
    useGSAP(() => {
        gsap.set(videoRef.current, {
            rotateX: -180,
            scale:0.5,
            z: -500,
            opacity: 0.8
        });
        gsap.to(videoRef.current, {
            rotateX:0,
            scale:1,
            z:0,
            opacity:1,
            ease:"none",
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 80%",
                end: "bottom top",
                scrub:1,
                pin:true,
                markers:true
            }
        })
    }, {scope: containerRef})
  return (
    <div ref={containerRef} className='relative w-screen h-screen'>
        <Canvas ref={videoRef} cameral={{position:[0,0,5], fov:50}}>
            <Model/>
        </Canvas>
    </div>
  )
}
