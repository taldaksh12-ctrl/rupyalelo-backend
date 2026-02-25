import React from "react";
import CrossComponent from "../components/svgComponents/CrossComponent";
import SlimGroup from "../components/modelImpl/SlimGroup";
import StarSvg from "../components/svgComponents/StarSvg";

export default function HowItWorks() {
  return (
    <section className="three">
      <div className="contain relative">
        <div className=" grid grid-cols-2 w-full">
          <div className=" relative w-full p-10 ">
            <h1 className=" font-brok scrollStretch relative leading-none text-[10vw] mx-4 h-fit w-fit">
              HOW IT WORKS
              <div className=" absolute top-30 -right-5 w-16 h-16">
                <StarSvg fill="#F4793A" />
              </div>
            </h1>
            <div className=" w-full h-full flex flex-row-reverse">
              <div className="w-4/5 font-medium h-full text-4xl text-black flex items-center justify-center">
              Apply in minutes. Get approved fast. Receive funds securely.</div>
            </div>
          </div>
          <div className=" w-full border-l border-black/40 m-10 h-[95%] flex items-center justify-center">
            <div className="w-full h-full relative flex items-center justify-center">
              <CrossComponent />
            </div>
            <div className="absolute flex items-center justify-center">
              <SlimGroup />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
