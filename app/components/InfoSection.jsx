"use client";
import React, { useEffect, useRef, forwardRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register the plugin
gsap.registerPlugin(ScrollTrigger);

// 1. Wrap InfoBuilder in forwardRef
const InfoBuilder = forwardRef(({ text, description, headingText="text-3xl w-[80%]", subtext="text-2xl", overall="border-t-2 border-t-white/40" }, ref) => {
  return (
    // Attach the forwarded ref to the main div
    <div
      ref={ref}
      className={`grid grid-cols-2 p-4 mb-10 ${overall} text-white`}
    >
      <div className="w-fit">
        <h1 className={headingText}>{text}</h1>
      </div>
      <p className={subtext}>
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

export default function InfoSection({ stories, headingText="text-3xl w-[80%]", subtext="text-2xl", overall="border-t-2 border-t-white/40"  }) {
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
    // gsap.context handles safe cleanup for React 18+ strict mode
    const ctx = gsap.context(() => {
      storyRefs.current.forEach((storyEl) => {
        gsap.fromTo(
          storyEl,
          {
            opacity: 0,
            y: 50, // Start 50px lower
          },
          {
            opacity: 1,
            y: 0, // Animate back to original position
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: storyEl,
              start: "top 85%", // Animation starts when the top of the element hits 85% down the viewport
              toggleActions: "play none none reverse", // Plays on scroll down, reverses when you scroll back up
            },
          }
        );
      });
    });

    return () => ctx.revert(); // Cleanup on unmount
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
