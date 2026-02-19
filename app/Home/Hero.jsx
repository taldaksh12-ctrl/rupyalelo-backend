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
              <div className="absolute lg:bottom-1/12 md:bottom-1/12  right-0">
                <h1 className="xl:text-4xl md:text-3xl font-semibold text-white scrollStretch font-sans ">
                  Smart Finance. Instant Loans.
                </h1>
                <Zigsvg className=" scale-125" />
              </div>
            </SvgComponentAnimation>
          </div>
        </div>
      </section>
    </>
  );
}
