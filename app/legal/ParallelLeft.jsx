"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import InfoSection from "../components/InfoSection";
import Scene from "../components/modelImpl/Scene";

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

export default function ParalledLeft({stories=[], heading1="fair", heading2="Policy",color="two"}) {
  const fovMap = {
    sm: 65,
    md: 70,
    lg: 50,
    xl: 45,
    "2xl": 40,
  };
  // 1. Create a ref for the entire row (our track)
  const containerRef = useRef(null);
  // 2. Create a ref for the image (the item to pin)
  const imageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current, // The whole row dictates start/end
        start: "top 5%",
        end: "bottom bottom", // Unpin when the bottom of the section hits the bottom of the viewport
        pin: imageRef.current, // Pin the image
        pinSpacing: true,
        pinReparent: true, // Prevents GSAP from breaking your flex layout
      });
    });

    return () => ctx.revert();
  }, []);

  

  return (
    <section className="one">
      <div className="contain">
        {/* 3. Attach containerRef to your main flex wrapper */}
        <div ref={containerRef} className="w-full  h-full relative flex">
          <div className="w-1/2 border-r-2 border-r-white/40 px-4">
            <InfoSection stories={stories} />
          </div>

          {/* 4. Removed 'self-start' so this column matches the left column's height */}
          <div
            ref={imageRef}
            className="w-1/2 h-fit  flex justify-end relative"
          >
            <div className=" flex flex-col mt-20 leading-none font-brok text-right text-[200px]">
              <h1>{heading1}</h1>
              <h1>{heading2}</h1>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
