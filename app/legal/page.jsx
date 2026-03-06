"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ReactLenis } from "lenis/react";
import ParallelRight from "./ParallelRight";
import ParalledLeft from "./ParallelLeft";
import {
  fairPractices,
  TermsAndConditions,
  PrivacyPolicy,
  collectionPolicy,
  outsourcingPolicy,
  riskManagementPolicy,
  interestRatePolicy,
  digitalLendingPolicy,
  recoveryPolicy,
} from "./fairPractice";

gsap.registerPlugin(ScrollTrigger);

export default function Page() {
  const lenisRef = useRef();
  const containerRef = useRef(null);

  useEffect(() => {
    function update(time) {
      lenisRef.current?.lenis?.raf(time * 1000);
    }
    lenisRef.current?.lenis?.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => gsap.ticker.remove(update);
  }, []);
  useGSAP(
    () => {
      const sections = document.querySelectorAll("section");

      sections.forEach((section, index) => {
        const container = section.querySelector(".contain");

        if (container) {
          gsap.to(container, {
            rotate: 0,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "top 20%",
              scrub: true,
            },
          });
        }
        if (index == sections.length - 1) return;
        ScrollTrigger.create({
          trigger: section,
          start: "bottom bottom",
          end: "bottom top",
          pin: true,
          pinSpacing: false,
        });
      });

      const scrollStretchEls =
        containerRef.current?.querySelectorAll(".scrollStretch");
      scrollStretchEls?.forEach((el) => {
        gsap.fromTo(
          el,
          { scaleY: 0.6 },
          {
            scaleY: 1.2,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "top 20%",
              scrub: true,
            },
          },
        );
      });
    },
    { scope: containerRef },
  );

  return (
    <ReactLenis root ref={lenisRef} options={{ autoRaf: false }}>
      <main ref={containerRef}>
        <ParalledLeft
            stories={fairPractices}
            heading1={"Fair Practice"}
            color="one text-white"
          />
          <ParallelRight
            color="two text-white"
            heading1={"Terms"}
            heading2={"and Conditions"}
            stories={TermsAndConditions}
          />
          <ParalledLeft
            color="five text-white"
            stories={PrivacyPolicy}
            heading1={"Privacy"}
          />
          <ParallelRight
            color="four text-white"
            heading1={"Collection"}
            stories={collectionPolicy}
          />
          <ParalledLeft
            color="five text-white"
            stories={outsourcingPolicy}
            heading1={"Outsourcing"}
          />
          <ParallelRight
            color="six text-white"
            heading1={"Risk Management"}
            stories={riskManagementPolicy}
          />
          <ParalledLeft
            color="one text-white"
            stories={interestRatePolicy}
            heading1={"Interest Rate"}
          />
          <ParallelRight heading1="Digital" stories={digitalLendingPolicy} />

          <ParalledLeft
            color="two text-white"
            stories={recoveryPolicy}
            heading1={"Recovery"}
          />
      </main>
    </ReactLenis>
  );
}
