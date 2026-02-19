import React from "react";
import Connectory from "../components/svgComponents/Connectory";
import SvgComponentAnimation from "../components/svgComponents/SvgComponentAnimation";
import Panel from "../components/Panel";

export default function TrustUs() {
  return (
    <section className="five">
      <div className="contain relative grid grid-rows-2 ">
        <div className="w-full h-full">
          <div className="w-full h-full relative flex items-center justify-center">
            <SvgComponentAnimation className=" w-full">
              <Connectory />
            </SvgComponentAnimation>
            <Panel image={"/Frame3.png"} />
          </div>
          <div className="w-full text-wh h-full grid grid-cols-2 border-t font-semibold border-t-white/40 pt-4">
            <div className="border-r h-full border-r-white/40 text-2xl px-5">10,000+ Applications Processed</div>
            <div className="w-full h-100 text-2xl px-5">₹50Cr+ Loans Disbursed!</div>
          </div>
        </div>
      </div>
    </section>
  );
}
