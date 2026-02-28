"use client";
import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import InfoSection from "../components/InfoSection";

gsap.registerPlugin(ScrollTrigger);

export default function ParalledLeft({
  stories = [],
  heading1 = "fair",
  heading2 = "Policy",
  color = "one",
}) {
  const containerRef = useRef(null);
  const imageRef = useRef(null);
  const hasInitialized = useRef(false); // prevents double init
useEffect(() => {
    if (!containerRef.current) return;

    // 1. Initialize matchMedia
    let mm = gsap.matchMedia();

    const observer = new IntersectionObserver(
      ([entry]) => {
        // 2. Wrap the logic in a desktop-only query (min-width: 1024px)
        mm.add("(min-width: 1024px)", () => {
          if (entry.isIntersecting && !hasInitialized.current) {
            hasInitialized.current = true;
            console.log("am visible - Desktop only");

            ScrollTrigger.create({
              trigger: containerRef.current,
              start: "top 5%",
              end: "bottom bottom",
              pin: imageRef.current,
              pinSpacing: true,
              pinReparent: true,
            });

            observer.disconnect();
          }
        });
      },
      {
        threshold: 0,
        rootMargin: "0px 0px -100px 0px",
      }
    );

    observer.observe(containerRef.current);

    return () => {
      observer.disconnect();
      mm.revert(); // 3. Clean up GSAP media queries
    };
  }, []);

  return (
    <section className={color}>
      <div className="contain">
        <div ref={containerRef} className="w-full relative flex md:flex-row flex-col-reverse h-full">
          <div className="md:w-[75%] md:border-r-2 border-r-white/40 ">
            <InfoSection stories={stories} subtext="text-justify bg-white border-1 border-white p-2 rounded-xl text-black" headingText="text-3xl md:w-[80%] w-full my-2" />
          </div>

          <div
            ref={imageRef}
            className=" h-fit flex md:justify-end justify-center relative"
          >
            <div className="flex flex-col md:mt-20 md:mx-10 leading-none font-brok md:text-right md:text-[10vw] text-7xl text-center">
              <h1>{heading1}</h1>
              <h1>{heading2}</h1>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}