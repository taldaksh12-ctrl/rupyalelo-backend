'use client';
import React from "react";
import InfoSection from "../components/modelImpl/InfoSection";
import { ScrollTrigger } from "gsap/ScrollTrigger";
export default function OurStory() {

  
  
  const stories = [
    {
      text: "Art Without Borders",
      description: `For over a decade behind the scenes of the art industry, building 500+ art fairs and working with thousands of artists, we've taken in countless stories. Along the way, one thing became clear: the art world isn’t isolated anymore. It’s part of something bigger — a world where disciplines overlap, and creativity knows no boundaries.`,
    },{
      text: "Rethinking Structures",
      description: `Yet, traditional structures still hold creatives back. Networking and social media promise connection, but in the era of algorithms and AI chances to be truly seen remain rare. With so much talent and limited demand, the endless race to success can feel unrewarding and exhausting. That’s where FOLLOW.ART comes in—to empower a quiet but unstoppable evolution of how the art world operates.`,
    },{
      text: "Forces Of Creativity",
      description: `Curators and artists are the revolutionary forces of this era. Artists spark ideas, and curators amplify their visions, shape the narrative and engage audiences. Despite their vital role, curators are often overlooked – lacking the legitimized professional space they deserve. Meanwhile, many artists are navigating an increasingly complex landscape, struggling to find the necessary support to grow their practice and reach.`,
    },{
      text: "Art Without Borders",
      description: `For over a decade behind the scenes of the art industry, building 500+ art fairs and working with thousands of artists, we've taken in countless stories. Along the way, one thing became clear: the art world isn’t isolated anymore. It’s part of something bigger — a world where disciplines overlap, and creativity knows no boundaries.`,
    },{
      text: "Rethinking Structures",
      description: `Yet, traditional structures still hold creatives back. Networking and social media promise connection, but in the era of algorithms and AI chances to be truly seen remain rare. With so much talent and limited demand, the endless race to success can feel unrewarding and exhausting. That’s where FOLLOW.ART comes in—to empower a quiet but unstoppable evolution of how the art world operates.`,
    },{
      text: "Forces Of Creativity",
      description: `Curators and artists are the revolutionary forces of this era. Artists spark ideas, and curators amplify their visions, shape the narrative and engage audiences. Despite their vital role, curators are often overlooked – lacking the legitimized professional space they deserve. Meanwhile, many artists are navigating an increasingly complex landscape, struggling to find the necessary support to grow their practice and reach.`,
    }
  ];
  return (
    <section className="one ">
      <div className="contain">
        <div className="w-full h-full relative flex ">
          {/* Left section for the data */}
          <div className="w-1/2 border-r-2 border-r-white/40 px-4">
            <InfoSection
            stories={stories}
            />
          </div>
          {/* Right section for the value */}
          <div className="w-1/2  ml-5 bg-pink-200 relative self-start ">
            <img className="w-[95%] bg-white sticky top-1.5" src="/ourStory.svg" />
          </div>
        </div>
      </div>
    </section>
  );
}
