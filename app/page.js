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
import InteractiveCanvas from "./components/InteractiveCanvas";
gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Home() {

const items = [
  'https://picsum.photos/500/500?grayscale', 
  'https://picsum.photos/600/600?grayscale', 
  'https://picsum.photos/400/400?grayscale'
];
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
          scaleY: 1,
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
        <main ref={containerRef}>
          <section className="one">
            <div className="contain">
              <div className="">
              </div>
            </div>
          </section>
          <section className="two">
            <div className="contain relative">
                <InteractiveCanvas image="/card-1.png" />
              <div className="">
                <h1 className=" font-hardbop scrollStretch font-bold text-[253px]">Entry Point</h1>
                <h1 className=" font-hardbop scrollStretch font-bold h-full w-[70vw]">
                  <SvgComponentAnimation>
                    <NexusCardSvg />
                  </SvgComponentAnimation>
                </h1>
              </div>
               
                {/* <Scene/> */}
                {/* <Slim/>  */}
            </div>
          </section>
          
          <footer>
            <h1>Footer</h1>
          </footer>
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