"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import InfoSection from "../components/InfoSection";
import Scene from "../components/modelImpl/Scene";
import Panel from "../components/Panel";

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);
export default function MeetTeam() {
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
      text: "Art Without Borders",
      description: `For over a decade behind the scenes of the art industry, building 500+ art fairs and working with thousands of artists, we've taken in countless stories. Along the way, one thing became clear: the art world isn’t isolated anymore. It’s part of something bigger — a world where disciplines overlap, and creativity knows no boundaries.`,
    },
    {
      text: "Rethinking Structures",
      description: `Yet, traditional structures still hold creatives back. Networking and social media promise connection, but in the era of algorithms and AI chances to be truly seen remain rare. With so much talent and limited demand, the endless race to success can feel unrewarding and exhausting. That’s where FOLLOW.ART comes in—to empower a quiet but unstoppable evolution of how the art world operates.`,
    },
    {
      text: "Forces Of Creativity",
      description: `Curators and artists are the revolutionary forces of this era. Artists spark ideas, and curators amplify their visions, shape the narrative and engage audiences. Despite their vital role, curators are often overlooked – lacking the legitimized professional space they deserve. Meanwhile, many artists are navigating an increasingly complex landscape, struggling to find the necessary support to grow their practice and reach.`,
    },
    {
      text: "Art Without Borders",
      description: `For over a decade behind the scenes of the art industry, building 500+ art fairs and working with thousands of artists, we've taken in countless stories. Along the way, one thing became clear: the art world isn’t isolated anymore. It’s part of something bigger — a world where disciplines overlap, and creativity knows no boundaries.`,
    },
    {
      text: "Rethinking Structures",
      description: `Yet, traditional structures still hold creatives back. Networking and social media promise connection, but in the era of algorithms and AI chances to be truly seen remain rare. With so much talent and limited demand, the endless race to success can feel unrewarding and exhausting. That’s where FOLLOW.ART comes in—to empower a quiet but unstoppable evolution of how the art world operates.`,
    },
    {
      text: "Forces Of Creativity",
      description: `Curators and artists are the revolutionary forces of this era. Artists spark ideas, and curators amplify their visions, shape the narrative and engage audiences. Despite their vital role, curators are often overlooked – lacking the legitimized professional space they deserve. Meanwhile, many artists are navigating an increasingly complex landscape, struggling to find the necessary support to grow their practice and reach.`,
    },
  ];

  return (
    <section className="two">
      <div className="contain">
        {/* 3. Attach containerRef to your main flex wrapper */}
        <div ref={containerRef} className="w-full  h-full relative flex">
          <div ref={imageRef} className="w-1/2 h-fit font-brok  flex relative">
            <div className=" flex flex-col mt-20 leading-none text-[200px]">
              <h1>MEET</h1>
              <h1>THE TEAM</h1>
            </div>
            
          </div>
          <div className="w-1/2 border-r-2 border-r-white/40 px-4">
            <InfoSection stories={stories} />
          </div>
        <Panel image={"/Frame3.png"}/>
          {/* 4. Removed 'self-start' so this column matches the left column's height */}
        </div>
      </div>
    </section>
  );
}
