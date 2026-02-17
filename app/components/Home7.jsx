import React from "react";
import TestimonialSvg from "./svgComponents/TestimonialSvg";
import SvgComponentAnimation from "./svgComponents/SvgComponentAnimation";
import CircularGallery from "./CircularGallery";
import ImageTrail from "./ImageTrial";
import Ready from "./svgComponents/Ready";
export default function Home7() {
  return (
    <section className="seven h-screen"> {/* Ensure section has height */}
      {/* 1. Added 'flex' and 'w-full' to the container to create the two-column split */}
      <div className="contain flex w-full relative bg-[#FA9F42] h-full">
        
        {/* LEFT SIDE: The "READY?" SVG */}
        <div className="w-full h-full border-r-2 border-r-white/40 flex items-center justify-center">
          <ImageTrail
            className="z-50 bg-[#FA9F42] w-full h-full"
            items={["/card-1.png", "/card-2.png", "/home.png"]}
            variant="1"
          >
            <SvgComponentAnimation className="w-full my-8 px-4 h-full overflow-visible py-4">
              <Ready />
            </SvgComponentAnimation>
          </ImageTrail>
        </div>

        {/* RIGHT SIDE: The Text and Button */}
        {/* 2. Changed w-4/5 to w-1/2 to balance the layout */}
        <div className="w-3/4 h-full flex items-center justify-center relative">
          <div className="flex flex-col items-center justify-center text-center px-12">
            
            <h1 className="font-sans text-3xl text-white leading-tight">
              Apply securely through our simple digital process and receive fast
              approval with complete transparency. No paperwork, no hidden
              charges — just reliable financial support when you need it.
            </h1>

            <a href="/contact-us" className="mt-8">
              <button className="border-2 border-white px-10 py-2 rounded-full font-semibold hover:bg-[#F57C00] hover:text-white transition-all duration-300 cursor-pointer">
                Contact us
              </button>
            </a>
            
          </div>
        </div>

      </div>
    </section>
  );
}