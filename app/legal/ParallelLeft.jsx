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

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasInitialized.current) {
          hasInitialized.current = true;
          console.log("am visible")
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
      },
      {
        threshold: 0, // 👈 IMPORTANT (don't use 0.2 unless needed)
        rootMargin: "0px 0px -100px 0px", // optional tweak
      }
    );

    observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section className={color}>
      <div className="contain">
        <div ref={containerRef} className="w-full relative flex">
          <div className="w-1/2 border-r-2 border-r-white/40 px-4">
            <InfoSection stories={stories} />
          </div>

          <div
            ref={imageRef}
            className="w-1/2 h-fit flex justify-end relative"
          >
            <div className="flex flex-col mt-20 leading-none font-brok text-right text-[200px]">
              <h1>{heading1}</h1>
              <h1>{heading2}</h1>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}