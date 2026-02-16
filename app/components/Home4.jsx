import React from "react";
import SvgComponentAnimation from "./svgComponents/SvgComponentAnimation";
import NexusCardSvg from "./svgComponents/NexusCardSvg";
import TwoPanel from "./TwoPanel";
export default function Home4() {
  return (
    <section className="four">
      <div className="contain relative grid grid-rows-2">
        <div className="w-full h-full">
          <div className="w-full h-full relative flex items-center justify-center overflow-visible">
            <SvgComponentAnimation className=" w-full h-full overflow-visible py-4">
              <NexusCardSvg />
            </SvgComponentAnimation>
            <TwoPanel image={["/Frame1.png", "/Frame2.png"]}/>
          </div>
        

        <div className="w-full text-wh h-full grid grid-cols-2 border-t font-semibold border-t-white/40 pt-4">
            <div className="border-r h-full border-r-white/40 text-2xl px-5">Experience the future of lending with Rupeyalelo's Nexus Card.
              Seamlessly connect your finances, access instant credit, and enjoy
              unparalleled convenience—all in one powerful card.</div>
            <div className="w-full h-100 text-2xl px-5">Experience the future of lending with Rupeyalelo's Nexus Card.
              Seamlessly connect your finances, access instant credit, and enjoy
              unparalleled convenience—all in one powerful card.</div>
          </div>
        </div>
      </div>
    </section>
  );
}
