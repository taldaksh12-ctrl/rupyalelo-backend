import React from "react";
import Connectory from "../components/svgComponents/Connectory";
import SvgComponentAnimation from "../components/svgComponents/SvgComponentAnimation";
import Panel from "../components/Panel";
import InfoSection from "../components/InfoSection";

export default function TrustUs() {
  const stories = [
    {
      text: "Built on Security",
      description: `Advanced digital safeguards protect your data and transactions at every stage.`,
    },
    {
      text: "Transparent by Design",
      description: `Clear pricing, straightforward terms, and zero hidden surprises.`,
    },
  ];

  const stories2 = [
    {
      text: "Faster Decisions",
      description: `Technology-driven processing ensures quicker approvals and smoother disbursals.`,
    },
    {
      text: "Reliable Partnerships",
      description: `Backed by trusted lenders and a strong financial ecosystem.`,
    },
  ];
  return (
    <section className="five">
      <div className="contain relative grid md:grid-rows-2 ">
        <div className="w-full h-full text-white">
          <div className="w-full h-full relative flex items-center justify-center md:flex-row flex-col">
            <SvgComponentAnimation className=" w-full">
              <Connectory />
            </SvgComponentAnimation>
            <Panel image={"/Frame3.png"} />
          </div>
          <div className="w-full text-wh h-full grid md:grid-cols-2 border-t font-semibold border-t-white/40 ">
          <div className="md:border-r-2 border-white/40">

            <InfoSection stories={stories} headingText="md:text-xl text-md" subtext="md:text-xl text-md" overall=" !flex !flex-row gap-4" />
          </div>
            
            <InfoSection stories={stories2} headingText="md:text-xl text-md" subtext="md:text-xl text-md" overall="!flex !flex-row gap-4"/>
          </div>
        </div>
      </div>
    </section>
  );
}
