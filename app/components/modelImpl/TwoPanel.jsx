"use client";
import { Canvas } from "@react-three/fiber";
import { Suspense, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import MeshImpl1 from "../models/MeshImpl1";
import { useScreenSize } from "@/app/hooks/useScreenSize";

gsap.registerPlugin(ScrollTrigger);

export default function TwoPanel({ image }) {

  const screenSize = useScreenSize();
  const fovMap = {
      "xs":20,
      "sm": 65,
    }
  const containerRef = useRef();
  const scrollProgress = useRef({ value: 0 });

  // Define the start and end coordinates
  const transitionData = {
    start: [0, -15],
    end: [10, 17],
  };
  const transitionData2 = {
    start: [-2, -13],
    end: [-9, 13],
  };
  const transitionData3 = {
    start: [4, -15],
    end: [4, 17],
  };
  const transitionData4 = {
    start: [-2, -13],
    end: [-2, 10],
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
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className=" top-0 left-0 md:absolute h-100 w-full md:h-screen md:w-screen z-30"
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
        camera={{ position: [0, 0, 40], fov: fovMap[screenSize] || 20 }}
        style={{ pointerEvents: "auto" }}
      >
        <Suspense fallback={null}>
          <MeshImpl1
            image={image[1]}
            progressRef={scrollProgress}
            scrollTransition={screenSize=='xs'?transitionData3:transitionData}
            baseCurve={8}
          />
          <MeshImpl1
            image={image[0]}
            progressRef={scrollProgress}
            scrollTransition={screenSize=='xs'?transitionData4:transitionData2}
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
