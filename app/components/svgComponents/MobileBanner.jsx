import React from "react";
import HeroMobiie from "./HeroMobiie";
import SvgComponentAnimation from "./SvgComponentAnimation";
import Zigsvg from "./Zigsvg";

export default function MobileBanner() {
  return (
    <SvgComponentAnimation className=" w-full h-full p-2 relative">
      <HeroMobiie />
      <div className="absolute top-[115%] left-[40%] rotate-115">
        <Zigsvg className=" lg:scale-125" />
      </div>
    </SvgComponentAnimation>
  );
}
