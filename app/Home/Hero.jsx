import React from "react";
import SvgComponentAnimation from "../components/svgComponents/SvgComponentAnimation";
import HomeBanner from "../components/svgComponents/HomeBanner";
import NexusCardSvg from "../components/svgComponents/NexusCardSvg";
import Zigsvg from "../components/svgComponents/Zigsvg";
import CurrencyView from "./CurrencyView";
// import Currency from './models/Currency'
export default function Hero() {
  return (
    <>
      <section className="one">
        <div className="contain !p-0">
          <div className="w-full h-full relative flex items-center justify-center">
            <SvgComponentAnimation className=" w-full h-full overflow-hidden py-4 relative">
              <HomeBanner />
              <div className="absolute top-[75%] left-[60%] rotate-115">
                <Zigsvg className=" lg:scale-125" />
              </div>
            </SvgComponentAnimation>
            <CurrencyView className={'w-[70%] h-full top-[20%] left-1/5'}/>
          </div>
        </div>
      </section>
    </>
  );
}
