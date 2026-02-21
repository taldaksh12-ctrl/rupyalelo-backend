"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import InfoSection from "../components/InfoSection";
import Scene from "../components/modelImpl/Scene";

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

export default function OurStory() {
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

  const stories = [
    {
      text: "ABOUT RUPYALELO",
      description: `Rupyalelo is a digital lending platform focused on making financial access faster, simpler, and more transparent. We help individuals and businesses connect with trusted lending partners through a secure, fully online process designed for convenience and reliability.`,
    },
    {
      text: "WHO WE ARE",
      description: `We are a technology-driven financial platform committed to making loans more accessible and stress-free. By combining digital innovation with strong partner networks, we enable faster approvals, secure processing, and clear communication at every step.
Our mission is to remove complexity from lending and provide users with a smooth, trustworthy financial experience.`,
    },
    {
      text: "OUR MISSION",
      description: `To empower people with quick, transparent, and secure financial solutions through a fully digital ecosystem.
We aim to make borrowing simple by reducing paperwork, improving processing speed, and ensuring complete clarity in pricing and terms.`,
    },
    {
      text: "OUR VISION",
      description: `To become a trusted digital financial platform that connects people with the right lending solutions while maintaining transparency, security, and customer-first service.`,
    }
  ];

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
            <Scene
              fovMap={fovMap}
              additionalStyle="top-10 w-1/2 h-1/2 left-15 -rotate-15"
            />
            <img
              className="w-[85%] " // Added a top margin so it doesn't pin flush against the browser edge
              src="/ourStory.svg"
              alt="Our Story"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
