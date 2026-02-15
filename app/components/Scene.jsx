import React, { useRef, Suspense, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Model from "./models/model"; 
import HelixSvg from "./svgComponents/HelixSvg";

gsap.registerPlugin(ScrollTrigger);

export default function Scene() {
  const containerRef = useRef(null);
  const scrollVal = useRef(0);
  
  // NEW: Track the DOM-level hover state
  const [isHovered, setIsHovered] = useState(false);

  useGSAP(
    () => {
      scrollVal.current = 0;
      gsap.to(scrollVal, {
        current: 1.0,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 55%",
          end: "+=500",
          scrub: 0.5,
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <div>
      <div 
        ref={containerRef} 
        className="h-240 w-300 -top-1/20 -left-1/6 absolute flex items-center justify-center"
        // NEW: Attach standard DOM pointer events here
        onPointerEnter={() => setIsHovered(true)}
        onPointerLeave={() => setIsHovered(false)}
      >
        <Canvas camera={{ position: [0, 0, 15], fov: 55 }}>
          <ambientLight intensity={0.5} />
          <Suspense fallback={null}>
            {/* NEW: Pass the boolean down to the Model */}
            <Model scrollProgress={scrollVal} isHovered={isHovered} />
          </Suspense>
        </Canvas>
      </div>
    </div>
  );
}