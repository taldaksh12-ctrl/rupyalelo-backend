"use client"
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ReactLenis } from "lenis/react";
import Navbar from "./Navbar";
import Footer from "./components/Footer";
import HomePage from "./Home/HomePage";
gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Home() {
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
  }, [])
  useGSAP(() => {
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
          }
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

    const scrollStretchEls = containerRef.current?.querySelectorAll(".scrollStretch");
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
        }
      );
    });
  }, { scope: containerRef })
  return (
    <>
      <ReactLenis root ref={lenisRef} options={{ autoRaf: false }}>
        <Navbar/>
        <main ref={containerRef}>
            
<HomePage/>
                <Footer/>
        </main>
      </ReactLenis>
    </>
  );
}