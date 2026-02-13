import React, { useRef, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Model from "./models/model"; // Import the component above

gsap.registerPlugin(ScrollTrigger);

export default function Scene() {
  const containerRef = useRef(null);
  // We use a mutable ref for scroll progress so we don't re-render the Canvas on every scroll event
  const scrollVal = useRef(0);

  useGSAP(
    () => {
      scrollVal.current = 0;

      gsap.to(scrollVal, {
        current: 1.0,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=200%",
          scrub: 0.5,
          pin: true,
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} style={{ height: "100vh", width: "100%" }}>
      <Canvas camera={{ position: [0, 0, 15], fov: 35 }}>
        <ambientLight intensity={0.5} />

        {/* Suspense is required because useVideoTexture is an async loader */}
        <Suspense fallback={null}>
          <Model scrollProgress={scrollVal} />
        </Suspense>
      </Canvas>
    </div>
  );
}
