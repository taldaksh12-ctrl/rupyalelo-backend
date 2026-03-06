import React from "react";
import CrossComponent from "../components/svgComponents/CrossComponent";
import SlimGroup from "../components/modelImpl/SlimGroup";
import StarSvg from "../components/svgComponents/StarSvg";

import { useScreenSize } from "@/app/hooks/useScreenSize";
export default function HowItWorks() {
  const screenSize = useScreenSize();
  return (
    <section className="three">
      <div className="contain !p-0 md:p-8 relative">
        <div className=" md:grid md:grid-cols-2 w-full flex flex-col -z-10 ">
          <div className=" relative w-full md:p-10 mt-10">
            <h1 className=" font-brok scrollStretch relative -z-10 leading-none text-center text-7xl md:text-[10vw] md:mx-4 h-fit md:w-fit w-full">
              HOW IT WORKS
              <div className=" absolute md:top-30 top-10 -right-0 md:-right-5 w-16 h-16">
                <StarSvg fill="#F4793A" />
              </div>
            </h1>
            <div className=" w-full h-full flex md:flex-row-reverse">
              <div className="md:w-4/5 font-medium h-full text-2xl md:text-4xl text-black flex items-center justify-center px-2">
                Apply in minutes | Get approved fast | Receive funds securely
              </div>
            </div>
          </div>
          <div className=" w-full md:border-l border-black/40 md:m-10 h-[95%] flex items-center justify-center">
            <div className="w-full h-full relative flex items-center justify-center">
              <CrossComponent className="-z-10" viewBox={screenSize=='xs'?"100 0 500 700":"-100 0 800 700" }/>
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
