"use client";
import React, { useEffect, useRef, forwardRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register the plugin
gsap.registerPlugin(ScrollTrigger);

// 1. Wrap InfoBuilder in forwardRef
const InfoBuilder = forwardRef(({ text, description, headingText="text-3xl w-full", subtext="text-2xl", overall="border-t-2 border-t-white/40" }, ref) => {
  return (
    // Attach the forwarded ref to the main div
    <div
      ref={ref}
      className={`grid md:grid-cols-3 md:p-4 py-4 md:mb-10 mt-4 ${overall} text-white`}
    >
      <div className="w-full md:col-span-1">
        <h1 className={headingText}>{text}</h1>
      </div>
      <p className={`${subtext} col-span-2`}>
        {description.split('\n').map((line, index) => (
        <React.Fragment key={index}>
          {line}
          <br />
        </React.Fragment>
      ))}</p>
    </div>
  );
});

// Set display name for debugging purposes (optional but good practice)
InfoBuilder.displayName = "InfoBuilder";

export default function InfoSection({ stories, headingText="text-3xl w-[80%] ", subtext="text-2xl", overall="border-t-2 border-t-white/40"  }) {
  // Array to hold references to all our story elements
  const storyRefs = useRef([]);
  // Reset the array on each render so it doesn't duplicate
  storyRefs.current = [];

  // Helper function to push elements to our refs array
  const addToRefs = (el) => {
    if (el && !storyRefs.current.includes(el)) {
      storyRefs.current.push(el);
    }
  };

  useEffect(() => {
  const ctx = gsap.context(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        isMobile: "(max-width: 576px)",
        isTablet: "(min-width: 577px) and (max-width: 1024px)",
        isDesktop: "(min-width: 1025px)",
      },
      (context) => {
        const { isMobile, isTablet } = context.conditions;

        storyRefs.current.forEach((storyEl) => {
          gsap.fromTo(
            storyEl,
            {
              opacity: 0,
              y: isMobile ? 30 : 50,
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: "power2.out",
              scrollTrigger: {
                trigger: storyEl,
                start: isMobile
                  ? "top 90%"
                  : isTablet
                  ? "top 90%"
                  : "top 95%",
                toggleActions: "play none none reverse",
              },
            }
          );
        });
      }
    );

    return () => mm.revert();
  });

  return () => ctx.revert();
}, []);

  return (
    <div className="w-full h-full">
      {stories.map((story, index) => (
        <InfoBuilder
          key={index}
          ref={addToRefs} // Add this element to our refs array
          text={story.text}
          description={story.description}
          subtext={subtext}
          overall={overall}
          headingText={headingText}
        />
      ))}
    </div>
  );
}
