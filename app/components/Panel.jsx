"use client";
import { Canvas } from "@react-three/fiber";
import { Suspense, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import MeshImpl1 from "./models/MeshImpl1";

gsap.registerPlugin(ScrollTrigger);

export default function Panel({ image }) {
    const containerRef = useRef();
    const scrollProgress = useRef({ value: 0 });

    // Define the start and end coordinates
    const transitionData = {
        start: [-5, -5],
        end: [5, 20],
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
                    markers: true,
                },
            });
        },
        { scope: containerRef }
    );

    return (
        <div
            ref={containerRef}
            className="border-2 border-red-600 absolute top-0 left-0 w-screen h-screen z-30"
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
                camera={{ position: [0, 0, 20], fov: 72 }}
                style={{ pointerEvents: "auto" }}
            >
                <Suspense fallback={null}>
                    <MeshImpl1
                        image={image}
                        progressRef={scrollProgress}
                        scrollTransition={transitionData}
                        baseCurve={8}
                        cardWidth={17}
                        cardHeight={10}
                        rotation={[-0.4, -0.4, 0.3]}
                    />
                </Suspense>
            </Canvas>
            {/* </div> */}
        </div>
    );
}
