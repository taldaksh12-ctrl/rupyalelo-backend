"use client"
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ReactLenis } from "lenis/react";
import NexusCardSvg from "./components/svgComponents/NexusCardSvg";
import SvgComponentAnimation from "./components/svgComponents/SvgComponentAnimation";
import Scene from "./components/Scene";
import Slim from "./components/Slim";
import TwoPanel from "./components/TwoPanel";
import Panel from "./components/Panel";
import Navbar from "./components/Navbar";
import Home1 from "./components/Home1";
import Home2 from "./components/Home2";
import Home3 from "./components/Home3";
import Home4 from "./components/Home4";

import Home5 from "./components/Home5";
import Home6 from "./components/Home6";
import Home7 from "./components/Home7";
import Footer from "./components/Footer";
import LoanCalculator from "./components/LoanCalculator";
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
            <Home1/>
            {/* <Home2/>
            <Home3/>
            <Home4/>
          <LoanCalculator/> */}
            <Home5/>
            <Home6/>
            <Home7/>
            <Footer/>
        </main>
      </ReactLenis>
    </>
  );
}
{/* <section className="one">
            <div className="contain">
              <div className="">
              </div>
            </div>
          </section>
          <section className="two">
            <div className="contain flex-col">
              <div className="">
                <h1 className=" font-hardbop scrollStretch font-bold text-[253px]">Entry Point</h1>
              </div>
              <div className=" w-fit h-fit">
                <Scene/>
              </div>
            </div>
          </section><section className="three">
            <div className="contain">
              <div className="col">
                <h1 className=" font-hardbop scrollStretch font-bold text-[253px]">Entry Point</h1>
              </div>
              <Slim/>
            </div>
          </section><section className="four">
            <div className="contain">
              <div className="col">
                <h1 className=" font-hardbop scrollStretch font-bold text-[253px]">Entry Point</h1>
              </div>
              <div className="col">
                <p>
                  added 3 packages, and audited 356 packages in 7s
                  <br /><br />
                  143 packages are looking for funding
                  <br />
                  run `npm fund` for details
                  <br /><br />
                  found 0 vulnerabilities
                  <br />
                  equipp@Equipps-MacBook-Pro rupeyalelo %
                </p>
              </div>
            </div>
          </section> */}