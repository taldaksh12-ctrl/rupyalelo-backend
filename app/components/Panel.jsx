"use client";
import { Canvas } from "@react-three/fiber";
import { Suspense, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import MeshImpl1 from "./models/MeshImpl1";
import { useScreenSize } from "@/app/hooks/useScreenSize";
gsap.registerPlugin(ScrollTrigger);

export default function Panel({ image }) {
    const containerRef = useRef();
    const scrollProgress = useRef({ value: 0 });
    const screenSize = useScreenSize();
      const fovMap = {
          "xs":65,
          "sm": 65,
          "md": 70,
          "lg": 50,
          "xl": 55,
          "2xl":60
        }

    // Define the start and end coordinates
    const transitionData = {
        start: [-5, -5],
        end: [5, 20],
    };
    const transitionData2 = {
        start: [-4, -5],
        end: [5, 10],
    };

    useGSAP(
        () => {
            gsap.to(scrollProgress.current, {
                value: 1,
                ease: "none",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 35%",
                    end: "center 20%",
                    scrub: 2,
                },
            });
        },
        { scope: containerRef }
    );

    return (
        <div
            ref={containerRef}
            className="md:absolute top-0 left-0 h-100 md:w-screen md:h-screen z-30"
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
                camera={{ position: [0, 0, 20], fov:  fovMap[screenSize] || 20}}
                style={{ pointerEvents: "auto" }}
            >
                <Suspense fallback={null}>
                    <MeshImpl1
                        image={image}
                        progressRef={scrollProgress}
                        scrollTransition={screenSize=='xs'?transitionData2:transitionData}
                        baseCurve={8}
                        cardWidth={17}
                        cardHeight={10}
                        rotation={[-0.1, -0.3, 0.2]}
                    />
                </Suspense>
            </Canvas>
            {/* </div> */}
        </div>
    );
}
