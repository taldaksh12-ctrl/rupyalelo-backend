import React from "react";
import SvgComponentAnimation from "./svgComponents/SvgComponentAnimation";
import HomeBanner from "./svgComponents/HomeBanner";
import NexusCardSvg from "./svgComponents/NexusCardSvg";
import Zigsvg from "./svgComponents/Zigsvg";
// import Currency from './models/Currency'
export default function Home1() {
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
