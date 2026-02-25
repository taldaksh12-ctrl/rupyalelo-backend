import React from "react";
import SvgComponentAnimation from "../components/svgComponents/SvgComponentAnimation";
import ImageTrail from "../components/ImageTrial";
import Ready from "../components/svgComponents/Ready";
import JoinUsRevolver from "../components/JoinUsRevolver";
export default function ApplyNow() {
  const trail = ["/emp/e1.webp", "/emp/e2.webp", "/emp/e3.webp","/emp/e4.jpg","/emp/e5.webp","/emp/e7.webp"]
  return (
    <section className="seven h-screen w-full overflow-hidden">
      {/* 1. Main container is now a flex column to stack content vertically */}
      <div className="contain w-full h-full bg-[#FA9F42] flex flex-col">
        
        {/* 2. TOP SECTION: This div grows to fill all available space */}
        <div className="grow flex w-full items-center justify-center">
          
          {/* LEFT SIDE: READY SVG */}
          <div className=" w-2/5 h-fit border-r-2 border-r-black/40 flex items-center justify-center">
            <ImageTrail
              className="z-50 bg-[#FA9F42] w-full h-full"
              items={trail}
              variant="1"
            >
              <SvgComponentAnimation className="w-full px-4 h-full flex items-center justify-center">
                <Ready />
              </SvgComponentAnimation>
            </ImageTrail>
          </div>

          {/* RIGHT SIDE: TEXT & BUTTON */}
          <div className="w-1/2 h-full flex items-center justify-center">
            <div className="flex flex-col items-center justify-center text-center px-12 max-w-2xl">
              <h1 className="font-sans xl:text-2xl 2xl:text-3xl text leading-tight">
                Apply securely through our simple digital process and receive
                fast approval with complete transparency. No paperwork, no
                hidden charges — just reliable financial support when you need
                it.
              </h1>

              <a href="/contact-us" className="mt-8">
                <button className="border-2 border-black px-10 py-2 rounded-full font-semibold hover:bg-[#F57C00] hover:text-white transition-all duration-300 cursor-pointer">
                  Contact us
                </button>
              </a>
            </div>
          </div>
        </div>

        {/* 3. BOTTOM SECTION: The Revolver sits naturally at the bottom */}
        <div className="w-full h-fit flex justify-center pb-8">
          <JoinUsRevolver />
        </div>

      </div>
    </section>
  );
}