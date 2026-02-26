import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Slim({ children, scrub = 1 }) {
  const scopeRef = useRef(null);
  const boxRef = useRef(null);
  const textRef = useRef(null);

  useGSAP(() => {
  const mm = gsap.matchMedia();

  mm.add(
    {
      isMobile: "(max-width: 576px)",
      isDesktop: "(min-width: 577px)",
    },
    (context) => {
      const { isMobile } = context.conditions;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: scopeRef.current,
          start: isMobile ? "top 80%" : "top 95%",
          end: isMobile ? "+=200" : "+=300",
          scrub: scrub,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        boxRef.current,
        { scaleX: 0.3 },
        { scaleX: 1, ease: "none" }
      ).fromTo(
        textRef.current,
        { opacity: 0 },
        { opacity: 1 },
        ">"
      );
    }
  );

  return () => mm.revert();
}, { scope: scopeRef });

  return (
    <div
      ref={scopeRef}
      className="h-fit w-fit flex items-center justify-center overflow-hidden to-35%"
    >
      <div
        ref={boxRef}
        className=" h-fit w-fit flex items-center justify-center"
        style={{ transform: "scaleX(0.3)" }} // Initial state
      >
        {children}
      </div>
    </div>
  );
}
