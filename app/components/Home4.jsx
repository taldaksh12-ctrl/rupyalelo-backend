import React from "react";
import SvgComponentAnimation from "./svgComponents/SvgComponentAnimation";
import NexusCardSvg from "./svgComponents/NexusCardSvg";
import TwoPanel from "./TwoPanel";
export default function Home4() {
  return (
    <section className="four">
      <div className="contain relative">
        <div className="w-full h-full relative flex items-center justify-center">
          <SvgComponentAnimation className=" w-full h-full overflow-visible py-4">
            <NexusCardSvg />
          </SvgComponentAnimation>
        </div>
        <div className="">
          <TwoPanel image={["/card-1.png", "/card-2.png"]}/>
        </div>
      </div>
    </section>
  );
}
