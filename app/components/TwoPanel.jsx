"use client";
import { Canvas } from "@react-three/fiber";
import { Suspense, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import MeshImpl1 from "./models/MeshImpl1";

gsap.registerPlugin(ScrollTrigger);

export default function TwoPanel({ image }) {
  const containerRef = useRef();
  const scrollProgress = useRef({ value: 0 });

  // Define the start and end coordinates
  const transitionData = {
    start: [4, -15],
    end: [10, 17],
  };
  const transitionData2 = {
    start: [0, -13],
    end: [-7, 13],
  };

  useGSAP(
    () => {
      gsap.to(scrollProgress.current, {
        value: 1,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          end: "bottom 20%",
          scrub: 1,
          markers: true,
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className=" border-2 top-0 left-0 absolute h-screen w-screen z-30"
    >
      {/* <div
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          width: "100%",
          pointerEvents: "none",
        }}
      > */}
      <Canvas
        camera={{ position: [0, 0, 40], fov: 20 }}
        style={{ pointerEvents: "auto" }}
      >
        <Suspense fallback={null}>
          <MeshImpl1
            image={image[1]}
            progressRef={scrollProgress}
            scrollTransition={transitionData}
            baseCurve={8}
          />
          <MeshImpl1
            image={image[0]}
            progressRef={scrollProgress}
            scrollTransition={transitionData2}
            baseCurve={14}
            position={[0,0,3]}
            rotation={[0, 13, 13]}
          />
        </Suspense>
      </Canvas>
      {/* </div> */}
    </div>
  );
}
