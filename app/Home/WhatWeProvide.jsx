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
      <div className="contain relative grid grid-rows-2 md:p-8 !p-0">
        <div className="w-full h-full">
          <div className="w-full h-full relative flex items-center justify-center overflow-visible md:flex-row flex-col">
            <SvgComponentAnimation className=" w-full h-full overflow-visible py-4">
              <NexusCardSvg />
            </SvgComponentAnimation>
            <TwoPanel image={["/Frame1.png", "/Frame2.png"]} />
          </div>

           <div className="w-full text-wh h-full grid md:grid-cols-2 font-semibold  pt-4">
            <InfoSection stories={stories} headingText="md:text-xl text-md" subtext="md:text-xl text-sm" overall="border-t-2 border-r-2 border-white/40"  />

            <InfoSection stories={stories2} headingText="md:text-xl text-md" subtext="md:text-xl text-sm" overall="border-t-2  border-white/40"/>
          </div>
        </div>
      </div>
    </section>
  );
}
