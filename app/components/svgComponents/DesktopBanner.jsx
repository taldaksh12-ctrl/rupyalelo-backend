import React from "react";
import SvgComponentAnimation from "./SvgComponentAnimation";
import HomeBanner from "./HomeBanner";
import Zigsvg from "./Zigsvg";

export default function DesktopBanner() {
  return (
    <SvgComponentAnimation className=" w-full h-full overflow-hidden mt-10 relative">
      <HomeBanner />
      <div className="absolute top-[75%] left-[60%] rotate-115">
        <Zigsvg className=" lg:scale-125" />
      </div>
    </SvgComponentAnimation>
  );
}
