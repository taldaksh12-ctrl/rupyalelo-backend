"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function BuildNetwork() {
  const containerRef = useRef(null);
  const playheadRef = useRef(null);

  const titleRefs = useRef([]);
  const descRefs = useRef([]);
  const numRefs = useRef([]);
  const lineRefs = useRef([]);

  titleRefs.current = [];
  descRefs.current = [];
  numRefs.current = [];
  lineRefs.current = [];

  const addTitle = (el) => {
    if (el && !titleRefs.current.includes(el)) titleRefs.current.push(el);
  };
  const addDesc = (el) => {
    if (el && !descRefs.current.includes(el)) descRefs.current.push(el);
  };
  const addNum = (el) => {
    if (el && !numRefs.current.includes(el)) numRefs.current.push(el);
  };
  const addLine = (el) => {
    if (el && !lineRefs.current.includes(el)) lineRefs.current.push(el);
  };

  const steps = [
    {
      title: "Building\nthe Network",
      desc: `
It all begins with people. By bringing together a community of curators and artists who prioritize collaboration over competition, we’re setting the stage for everything FOLLOW.ART is destined to become.`,
      num: "1",
    },
    {
      title: "Releasing\nthe NEXUS Card",
      desc: `Next comes the NEXUS Card, your all-in-one professional tool for presentation and recognition. It serves as the key to discoverability, paving the way for your presence in the Connectory.`,
      num: "2",
    },
    {
      title: "Releasing\nthe Connectory",
      desc: `
Think of the Curator and Artist Connectory as a shortcut to showcase yourself and to discover other creatives. No algorithms, no gatekeepers, just discoverability and collaboration built around your work and interests.`,
      num: "3",
    },
    {
      title: "Amplifying\nFeatures",
      desc: `
Once the network and tools are live, we’ll introduce advanced features to level-up curator and artist collaboration — event tools, open calls, and more. Each new stage builds upon the previous one, creating a platform that listens to your feedback and empowers you at every step.`,
      num: "4",
    },
  ];

  useEffect(() => {
    // Setup initial hidden states
    gsap.set(titleRefs.current.slice(1), { yPercent: 100, opacity: 0 });
    gsap.set(descRefs.current.slice(1), { yPercent: 100, opacity: 0 });
    gsap.set(numRefs.current.slice(1), { yPercent: 100, opacity: 0 });
    gsap.set(lineRefs.current.slice(0, 10), { width: "2.5rem", opacity: 1 });
    gsap.set(lineRefs.current.slice(10, 40), { width: "1rem", opacity: 0.2 });

    const ctx = gsap.context(() => {
      let currentStep = 0;
      const playheadPositions = ["25%", "50%", "75%", "100%"];

      // The transition engine: This safely routes all elements to their correct positions
      const goToStep = (stepIndex) => {
        if (stepIndex === currentStep) return;
        currentStep = stepIndex;

        // overwrite: "auto" kills any currently running animations on these elements
        // to prevent overlapping glitches if the user scrolls very fast
        const animSettings = {
          duration: 0.6,
          ease: "power2.out",
          overwrite: "auto",
        };

        // 1. Move Playhead
        gsap.to(playheadRef.current, {
          top: playheadPositions[stepIndex],
          ...animSettings,
        });

        // 2. Route Text Elements
        steps.forEach((_, i) => {
          if (i < stepIndex) {
            // Steps above the current one (Move UP and fade OUT)
            gsap.to(
              [titleRefs.current[i], descRefs.current[i], numRefs.current[i]],
              { yPercent: -100, opacity: 0, ...animSettings }
            );
          } else if (i === stepIndex) {
            // The active step (Move to CENTER and fade IN)
            gsap.to(
              [titleRefs.current[i], descRefs.current[i], numRefs.current[i]],
              { yPercent: 0, opacity: 1, ...animSettings }
            );
          } else {
            // Steps below the current one (Move DOWN and fade OUT)
            gsap.to(
              [titleRefs.current[i], descRefs.current[i], numRefs.current[i]],
              { yPercent: 100, opacity: 0, ...animSettings }
            );
          }
        });

        // 3. Animate Lines
        // Expand lines up to the current step target
        gsap.to(lineRefs.current.slice(0, (stepIndex + 1) * 10), {
          width: "2.5rem",
          opacity: 1,
          duration: 0.4,
          ease: "back.out(1.5)",
          stagger: 0.02,
          overwrite: "auto",
        });
        // Retract lines beyond the current step target (stagger: -0.01 makes them retract from bottom to top)
        gsap.to(lineRefs.current.slice((stepIndex + 1) * 10), {
          width: "1rem",
          opacity: 0.2,
          duration: 0.4,
          stagger: -0.01,
          overwrite: "auto",
        });
      };

      // THE MASTER PIN
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        // "+=400%" locks the pin for exactly 4 times the container's height
        end: "+=400%",
        pin: true,
        // onUpdate tracks the literal progress of the pin (0.0 to 1.0)
        onUpdate: (self) => {
          let targetStep = 0;
          if (self.progress >= 0.25) targetStep = 1;
          if (self.progress >= 0.5) targetStep = 2;
          if (self.progress >= 0.75) targetStep = 3;

          goToStep(targetStep);
        },
      });
    });

    return () => ctx.revert();
  }, [steps]);

  return (
    <section
      ref={containerRef}
      className="w-full h-screen bg-[#949b8e] relative flex overflow-hidden font-sans"
    >
      {/* ---------------- LEFT COLUMN (Text) ---------------- */}
      <div className="w-[45%] h-full flex flex-col justify-between py-[12vh] pl-16 pr-8 relative z-10">
        <div className="relative w-full h-[12rem] overflow-hidden">
          {steps.map((step, index) => (
            <div
              key={`title-${index}`}
              ref={addTitle}
              className="absolute inset-0 w-full h-full flex items-start"
            >
              <h1 className="text-6xl font-medium text-white leading-tight whitespace-pre-line tracking-tight">
                {step.title}
              </h1>
            </div>
          ))}
        </div>

        <div className="relative w-full h-[12rem] overflow-hidden">
          {steps.map((step, index) => (
            <div
              key={`desc-${index}`}
              ref={addDesc}
              className="absolute inset-0 w-full h-full flex items-end"
            >
              <p className="text-2xl text-white/80 max-w-lg leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ---------------- CENTER COLUMN (Track & Playhead) ---------------- */}
      <div className="w-[10%] h-full relative py-[12vh] flex justify-center">
        <div className="relative w-full h-full flex flex-col justify-between items-center">
          {Array.from({ length: 40 }).map((_, i) => (
            <div
              key={`line-${i}`}
              ref={addLine}
              className="h-[2px] bg-[#1a1a1a]"
            />
          ))}

          <div
            ref={playheadRef}
            className="absolute left-1/2 w-12 h-12 bg-[#1a1a1a] flex items-center justify-center transform -translate-x-1/2 -translate-y-1/2 z-20"
            style={{ top: "25%" }}
          >
            <svg
              className="w-5 h-5 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="3"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* ---------------- RIGHT COLUMN (Numbers) ---------------- */}
      <div className="w-[45%] h-full relative flex items-center justify-end pr-16">
        <span className="absolute top-[12vh] right-16 text-6xl font-black text-[#1a1a1a] uppercase tracking-tighter">
          Step
        </span>

        <div className="relative w-[300px] h-[30vh] overflow-hidden text-right">
          {steps.map((step, index) => (
            <div
              key={`num-${index}`}
              ref={addNum}
              className="absolute inset-0 w-full h-full flex items-end justify-end leading-none"
            >
              <span className="text-[25vh] font-black text-[#1a1a1a] leading-none tracking-tighter block mb-[-3vh]">
                {step.num}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
