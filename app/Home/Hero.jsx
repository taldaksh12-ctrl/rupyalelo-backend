import React from "react";
import SvgComponentAnimation from "../components/svgComponents/SvgComponentAnimation";
import HomeBanner from "../components/svgComponents/HomeBanner";
import NexusCardSvg from "../components/svgComponents/NexusCardSvg";
import Zigsvg from "../components/svgComponents/Zigsvg";
// import Currency from './models/Currency'
export default function Hero() {
  return (
    <>
      <section className="one">
        <div className="contain ">
          <div className="w-full h-full relative flex items-center justify-center">
            <SvgComponentAnimation className=" w-[90%] h-full overflow-visible py-4 relative">
              <HomeBanner />
              <div className="absolute top-4/6 left-4/6 rotate-115">
                <Zigsvg className=" lg:scale-125" />
              </div>
            </SvgComponentAnimation>
            <video
              autoPlay
              loop
              muted
              className="absolute w-4/5 "
            >
              <source src="/currency.webm" type="video/webm" />
            </video>
          </div>
        </div>
      </section>
    </>
  );
}
