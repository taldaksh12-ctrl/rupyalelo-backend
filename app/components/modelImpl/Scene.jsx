import React, { useRef, Suspense, useState } from "react";
import { useScreenSize } from "@/app/hooks/useScreenSize";
import { Canvas } from "@react-three/fiber";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Model from "../models/model";

gsap.registerPlugin(ScrollTrigger);

export default function Scene() {
  const containerRef = useRef(null);
  const scrollVal = useRef(0);
  const screenSize = useScreenSize();
  // NEW: Track the DOM-level hover state
  const [isHovered, setIsHovered] = useState(false);
  const fovMap = {
    "sm": 65,
    "md": 70,
    "lg": 50,
    "xl": 45,
  };
  console.log("Current screen size:", screenSize, "Using FOV:", fovMap[screenSize] || 100);
  const fov = fovMap[screenSize] || 45;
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
        className=" w-full h-full   absolute"
        // NEW: Attach standard DOM pointer events here
        onPointerEnter={() => setIsHovered(true)}
        onPointerLeave={() => setIsHovered(false)}
      >
        <Canvas camera={{ position: [0, 0, 15], fov: fovMap[screenSize] || 45 }}>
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

// lg:-top-1/20 xl:-top-1/6 xl:-left-50 2xl:-left-1/6