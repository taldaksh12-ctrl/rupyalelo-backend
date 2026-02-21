import React from "react";
import SvgComponentAnimation from "../components/svgComponents/SvgComponentAnimation";
import NexusCardSvg from "../components/svgComponents/NexusCardSvg";
import TwoPanel from "../components/modelImpl/TwoPanel";
import InfoSection from "../components/InfoSection";
export default function WhatWeProvide() {
  const stories = [
    {
      text: "Instant Personal Loan",
      description: `Get quick access to funds through a fully digital process designed for speed and convenience. Our simplified application flow helps you apply easily and receive faster approvals with minimal paperwork.`,
    },
    {
      text: "Secure Digital Processing",
      description: `Every step of the journey is protected through secure technology and encrypted verification systems. We ensure your personal and financial information remains safe and handled with complete confidentiality.`,
    },
  ];

  const stories2 = [
    {
      text: "Transparent Loan Terms",
      description: `We believe in clarity and honesty. All charges, repayment details, and loan terms are clearly communicated upfront so you always know exactly what to expect before moving forward.`,
    },
    {
      text: "Trusted Partner Network",
      description: `Rupyalelo works with verified lending partners across India to provide reliable financial solutions. Our network helps ensure smooth processing, faster responses, and dependable service.`,
    },
  ];
  return (
    <section className="four">
      <div className="contain relative grid grid-rows-2">
        <div className="w-full h-full">
          <div className="w-full h-full relative flex items-center justify-center overflow-visible">
            <SvgComponentAnimation className=" w-full h-full overflow-visible py-4">
              <NexusCardSvg />
            </SvgComponentAnimation>
            <TwoPanel image={["/Frame1.png", "/Frame2.png"]} />
          </div>

           <div className="w-full text-wh h-full grid grid-cols-2 border-t font-semibold border-t-white/40 pt-4">
            <InfoSection stories={stories} headingText="text-xl" subtext="text-xl" overall="" />

            <InfoSection stories={stories2} headingText="text-xl" subtext="text-xl" overall=""/>
          </div>
        </div>
      </div>
    </section>
  );
}
