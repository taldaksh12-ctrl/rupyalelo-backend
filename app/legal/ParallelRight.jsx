"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import InfoSection from "../components/InfoSection";

gsap.registerPlugin(ScrollTrigger);

export default function ParallelRight({
  stories = [],
  heading1 = "Terms",
  heading2 = "& Policies",
  color = "two",
}) {
  const containerRef = useRef(null);
  const imageRef = useRef(null);
  const hasInitialized = useRef(false);

  useEffect(() => {
    if (!containerRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasInitialized.current) {
          hasInitialized.current = true;

          ScrollTrigger.create({
            trigger: containerRef.current,
            start: "top 5%",
            end: "bottom bottom",
            pin: imageRef.current,
            pinSpacing: true,
            pinReparent: true,
          });

          observer.disconnect(); // run only once
        }
      },
      {
        threshold: 0, // trigger as soon as it enters
      }
    );

    observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section className={color}>
      <div className="contain">
        <div ref={containerRef} className="w-full relative flex">
          <div ref={imageRef} className="w-1/2 h-fit font-brok flex relative">
            <div className="flex flex-col mt-20 leading-none text-[200px]">
              <h1>{heading1}</h1>
              <h1>{heading2}</h1>
            </div>
          </div>

          <div className="w-1/2 border-l-2 border-l-white/40 px-4">
            <InfoSection stories={stories} />
          </div>
        </div>
      </div>
    </section>
  );
}