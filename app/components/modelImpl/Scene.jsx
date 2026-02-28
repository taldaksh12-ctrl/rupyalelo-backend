import React, { useRef, Suspense, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Model from "../models/model";
import { useScreenSize } from "@/app/hooks/useScreenSize";

gsap.registerPlugin(ScrollTrigger);

export default function Scene({fovMap,additionalStyle='',url="",zoom=15}) {
  const containerRef = useRef(null);
  const scrollVal = useRef(0);
  const screenSize = useScreenSize();
  // NEW: Track the DOM-level hover state
  const [isHovered, setIsHovered] = useState(false);
  ;
  const fov = fovMap[screenSize] || 45;
  console.log(screenSize)
  
  useGSAP(() => {
  const mm = gsap.matchMedia();

  mm.add("(max-width: 576px)", () => {
    gsap.to(scrollVal, {
      current: 1,
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
        end: "+=500",
        scrub: 0.5,
      },
    });
  });

  mm.add("(min-width: 577px)", () => {
    gsap.to(scrollVal, {
      current: 1,
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 55%",
        end: "+=500",
        scrub: 0.5,
      },
    });
  });

  return () => mm.revert();
}, { scope: containerRef });
  return (
      <div 
        ref={containerRef} 
        className={` absolute ${additionalStyle}`}
        // NEW: Attach standard DOM pointer events here
        onPointerEnter={() => setIsHovered(true)}
        onPointerLeave={() => setIsHovered(false)}
      >
        <Canvas camera={{ position: [0, 0, zoom], fov: fovMap[screenSize] || 45 }}>
          <ambientLight intensity={0.5} />
          <Suspense fallback={null}>
            {/* NEW: Pass the boolean down to the Model */}
            <Model scrollProgress={scrollVal} url={url} isHovered={isHovered} />
          </Suspense>
        </Canvas>
      </div>
  );
}

// lg:-top-1/20 xl:-top-1/6 xl:-left-50 2xl:-left-1/6