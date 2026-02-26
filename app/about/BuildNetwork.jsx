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

  // Helper to reset refs on re-render
  const setRef = (refsArray) => (el) => {
    if (el && !refsArray.current.includes(el)) refsArray.current.push(el);
  };

  const steps = [
    { title: "Apply Online", num: "1", desc: "Start by filling out a simple online application form with your basic details." },
    { title: "Verification", num: "2", desc: "Upload your required documents securely through our digital platform." },
    { title: "Approval", num: "3", desc: "Our streamlined process allows faster decisions for your confirmation." },
    { title: "Disbursal", num: "4", desc: "Funds are transferred directly to your bank account safely and quickly." },
  ];

  useEffect(() => {
    const mm = gsap.matchMedia();

    // Default hidden states
    gsap.set([titleRefs.current.slice(1), descRefs.current.slice(1), numRefs.current.slice(1)], { 
      yPercent: 100, 
      opacity: 0 
    });

    mm.add({
      isDesktop: "(min-width: 768px)",
      isMobile: "(max-width: 767px)"
    }, (context) => {
      const { isDesktop } = context.conditions;
      let currentStep = 0;
      const positions = ["25%", "50%", "75%", "100%"];

      const goToStep = (stepIndex) => {
        if (stepIndex === currentStep) return;
        currentStep = stepIndex;

        const animSettings = { duration: 0.5, ease: "power2.out", overwrite: "auto" };

        // 1. Move Playhead (Top for Desktop, Left for Mobile)
        gsap.to(playheadRef.current, {
          [isDesktop ? "top" : "left"]: positions[stepIndex],
          ...animSettings
        });

        // 2. Text/Numbers Transition
        steps.forEach((_, i) => {
          let yDest = 100; // Default: below
          if (i < stepIndex) yDest = -100; // Above
          if (i === stepIndex) yDest = 0; // Active

          gsap.to([titleRefs.current[i], descRefs.current[i], numRefs.current[i]], {
            yPercent: yDest,
            opacity: i === stepIndex ? 1 : 0,
            ...animSettings
          });
        });

        // 3. Line Animations (Height for Desktop, Width for Mobile)
        const activeLines = lineRefs.current.slice(0, (stepIndex + 1) * 10);
        const inactiveLines = lineRefs.current.slice((stepIndex + 1) * 10);

        gsap.to(activeLines, {
          [isDesktop ? "width" : "height"]: "2.5rem",
          opacity: 1,
          stagger: 0.02,
          overwrite: "auto"
        });
        gsap.to(inactiveLines, {
          [isDesktop ? "width" : "height"]: "1rem",
          opacity: 0.2,
          stagger: -0.01,
          overwrite: "auto"
        });
      };

      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "+=300%",
        pin: true,
        scrub: true,
        onUpdate: (self) => {
          const step = Math.min(Math.floor(self.progress * 4), 3);
          goToStep(step);
        }
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={containerRef} className="w-full h-screen bg-[#949b8e] flex flex-col md:flex-row overflow-hidden font-sans">
      
      {/* TEXT COLUMN */}
      <div className="w-full md:w-[45%] h-[40%] md:h-full flex flex-col justify-center md:justify-between py-8 md:py-[12vh] px-8 md:pl-16 relative z-10">
        <div className="relative w-full h-[4rem] md:h-[12rem] overflow-hidden">
          {steps.map((step, i) => (
            <div key={`t-${i}`} ref={setRef(titleRefs)} className="absolute inset-0 flex items-center md:items-start">
              <h1 className="text-3xl md:text-6xl font-medium text-white tracking-tight">{step.title}</h1>
            </div>
          ))}
        </div>
        <div className="relative w-full h-[6rem] md:h-[12rem] overflow-hidden mt-4">
          {steps.map((step, i) => (
            <div key={`d-${i}`} ref={setRef(descRefs)} className="absolute inset-0 flex items-start md:items-end">
              <p className="text-lg md:text-2xl text-white/80 max-w-lg">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* TRACK COLUMN (Vertical on Desktop, Horizontal on Mobile) */}
      <div className="w-full md:w-[10%] h-[60px] md:h-full relative px-8 md:py-[12vh] flex items-center justify-center">
        <div className="relative w-full h-full flex flex-row md:flex-col justify-between items-center">
          {Array.from({ length: 40 }).map((_, i) => (
            <div key={`l-${i}`} ref={setRef(lineRefs)} className="w-[2px] md:w-auto h-4 md:h-[2px] bg-[#1a1a1a]" />
          ))}
          <div ref={playheadRef} className="absolute top-1/2 md:left-1/2 w-10 h-10 md:w-12 md:h-12 bg-[#1a1a1a] flex items-center justify-center -translate-x-1/2 -translate-y-1/2 z-20" style={{ left: "25%", top: "50%" }}>
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/></svg>
          </div>
        </div>
      </div>

      {/* NUMBERS COLUMN */}
      <div className="w-full md:w-[45%] h-[30%] md:h-full relative flex flex-row md:flex-col items-center justify-center md:justify-end md:pr-16">
        <span className="md:absolute top-[12vh] right-16 text-2xl md:text-6xl font-black text-[#1a1a1a] uppercase mr-4 md:mr-0">Step</span>
        <div className="relative w-[100px] md:w-[300px] h-[100px] md:h-[30vh] overflow-hidden">
          {steps.map((step, i) => (
            <div key={`n-${i}`} ref={setRef(numRefs)} className="absolute inset-0 flex items-center md:items-end justify-center md:justify-end">
              <span className="text-8xl md:text-[25vh] font-black text-[#1a1a1a] leading-none">{step.num}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}