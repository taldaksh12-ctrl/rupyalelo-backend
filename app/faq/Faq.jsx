"use client";
import React, { useEffect, useRef } from "react";
import FaqSection from "./FaqSection";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CrossComponent from "../components/svgComponents/CrossComponent";
gsap.registerPlugin(ScrollTrigger);
export default function Faq() {
  // 1. Create a ref for the entire row (our track)
  const containerRef = useRef(null);
  // 2. Create a ref for the image (the item to pin)
  const imageRef = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current, // The whole row dictates start/end
        start: "top 5%",
        end: "bottom bottom", // Unpin when the bottom of the section hits the bottom of the viewport
        pin: imageRef.current, // Pin the image
        pinSpacing: true,
        pinReparent: true, // Prevents GSAP from breaking your flex layout
        invalidateOnRefresh: true, // Recalculate on refresh
      });
    });

    // Watch for container size changes (accordion expand/collapse)
    const resizeObserver = new ResizeObserver(() => {
      ScrollTrigger.refresh();
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    return () => {
      ctx.revert();
      resizeObserver.disconnect();
    };
  }, []);
  const s1 = [
    {
      heading: "For Artists",
      accordion: [
        {
          value: "Getting Started",
          content: [
            {
              que: "How do I get started on RUPELELO?1",
              ans: `just head to follow.art/signup. it takes a minute to sign up and a few more to set up your nexus card.`,
            },
            {
              que: "How do I get started on RUPELELO?1",
              ans: `just head to follow.art/signup. it takes a minute to sign up and a few more to set up your nexus card.`,
            },
            {
              que: "How do I get started on RUPELELO?1",
              ans: `just head to follow.art/signup. it takes a minute to sign up and a few more to set up your nexus card.`,
            },
          ],
        },
        {
          value: "Getting Started2",
          content: [
            {
              que: "How do I get started on RUPELELO?2",
              ans: `just head to follow.art/signup. it takes a minute to sign up and a few more to set up your nexus card.`,
            },
            {
              que: "How do I get started on RUPELELO?2",
              ans: `just head to follow.art/signup. it takes a minute to sign up and a few more to set up your nexus card.`,
            },
            {
              que: "How do I get started on RUPELELO?2",
              ans: `just head to follow.art/signup. it takes a minute to sign up and a few more to set up your nexus card.`,
            },
          ],
        },
        {
          value: "Getting Started3",
          content: [
            {
              que: "How do I get started on RUPELELO?3",
              ans: `just head to follow.art/signup. it takes a minute to sign up and a few more to set up your nexus card.`,
            },
            {
              que: "How do I get started on RUPELELO?3",
              ans: `just head to follow.art/signup. it takes a minute to sign up and a few more to set up your nexus card.`,
            },
            {
              que: "How do I get started on RUPELELO?3",
              ans: `just head to follow.art/signup. it takes a minute to sign up and a few more to set up your nexus card.`,
            },
          ],
        },
      ],
    },
    {
      heading: "For Artists",
      accordion: [
        {
          value: "Getting Started",
          content: [
            {
              que: "How do I get started on RUPELELO?1",
              ans: `just head to follow.art/signup. it takes a minute to sign up and a few more to set up your nexus card.`,
            },
            {
              que: "How do I get started on RUPELELO?1",
              ans: `just head to follow.art/signup. it takes a minute to sign up and a few more to set up your nexus card.`,
            },
            {
              que: "How do I get started on RUPELELO?1",
              ans: `just head to follow.art/signup. it takes a minute to sign up and a few more to set up your nexus card.`,
            },
          ],
        },
        {
          value: "Getting Started2",
          content: [
            {
              que: "How do I get started on RUPELELO?2",
              ans: `just head to follow.art/signup. it takes a minute to sign up and a few more to set up your nexus card.`,
            },
            {
              que: "How do I get started on RUPELELO?2",
              ans: `just head to follow.art/signup. it takes a minute to sign up and a few more to set up your nexus card.`,
            },
            {
              que: "How do I get started on RUPELELO?2",
              ans: `just head to follow.art/signup. it takes a minute to sign up and a few more to set up your nexus card.`,
            },
          ],
        },
        {
          value: "Getting Started3",
          content: [
            {
              que: "How do I get started on RUPELELO?3",
              ans: `just head to follow.art/signup. it takes a minute to sign up and a few more to set up your nexus card.`,
            },
            {
              que: "How do I get started on RUPELELO?3",
              ans: `just head to follow.art/signup. it takes a minute to sign up and a few more to set up your nexus card.`,
            },
            {
              que: "How do I get started on RUPELELO?3",
              ans: `just head to follow.art/signup. it takes a minute to sign up and a few more to set up your nexus card.`,
            },
          ],
        },
      ],
    },
    {
      heading: "For Artists",
      accordion: [
        {
          value: "Getting Started",
          content: [
            {
              que: "How do I get started on RUPELELO?1",
              ans: `just head to follow.art/signup. it takes a minute to sign up and a few more to set up your nexus card.`,
            },
            {
              que: "How do I get started on RUPELELO?1",
              ans: `just head to follow.art/signup. it takes a minute to sign up and a few more to set up your nexus card.`,
            },
            {
              que: "How do I get started on RUPELELO?1",
              ans: `just head to follow.art/signup. it takes a minute to sign up and a few more to set up your nexus card.`,
            },
          ],
        },
        {
          value: "Getting Started2",
          content: [
            {
              que: "How do I get started on RUPELELO?2",
              ans: `just head to follow.art/signup. it takes a minute to sign up and a few more to set up your nexus card.`,
            },
            {
              que: "How do I get started on RUPELELO?2",
              ans: `just head to follow.art/signup. it takes a minute to sign up and a few more to set up your nexus card.`,
            },
            {
              que: "How do I get started on RUPELELO?2",
              ans: `just head to follow.art/signup. it takes a minute to sign up and a few more to set up your nexus card.`,
            },
          ],
        },
        {
          value: "Getting Started3",
          content: [
            {
              que: "How do I get started on RUPELELO?3",
              ans: `just head to follow.art/signup. it takes a minute to sign up and a few more to set up your nexus card.`,
            },
            {
              que: "How do I get started on RUPELELO?3",
              ans: `just head to follow.art/signup. it takes a minute to sign up and a few more to set up your nexus card.`,
            },
            {
              que: "How do I get started on RUPELELO?3",
              ans: `just head to follow.art/signup. it takes a minute to sign up and a few more to set up your nexus card.`,
            },
          ],
        },
      ],
    },
  ];

  // useEffect(() => {
  //   const ctx = gsap.context(() => {
  //     ScrollTrigger.create({
  //       trigger: containerRef.current, // The whole row dictates start/end
  //       start: "top 5%",
  //       end: "bottom bottom", // Unpin when the bottom of the section hits the bottom of the viewport
  //       pin: imageRef.current, // Pin the image
  //       pinSpacing: true,
  //       pinReparent: true, // Prevents GSAP from breaking your flex layout
  //     });
  //   });

  //   return () => ctx.revert();
  // }, []);

  return (
    <section className="one">
      <div className="contain">
        {/* 3. Attach containerRef to your main flex wrapper */}
        <div ref={containerRef} className="w-full  h-full relative flex">
          <div
            ref={imageRef}
            className="w-1/2 h-screen flex items-start sticky top-0"
          >
            {/* The Text */}
            <div className="flex flex-col mt-20 leading-none text-[200px] z-10">
              <h1>MEET</h1>
              <h1>THE TEAM</h1>
            </div>

            {/* 2. The Cross Component is now inside the same pinned container */}
            <CrossComponent className="absolute top-0 rigth-0 -z-10 w-full h-full opacity-20" />
          </div>

          {/* The FAQ Column */}
          <div className="w-1/2 top-20 h-fit relative px-4">
            <div className="flex flex-col items-center">
              {s1.map((item, key) => (
                <FaqSection
                  key={key}
                  heading={item.heading}
                  items={item.accordion}
                />
              ))}
            </div>
          </div>
          {/* 4. Removed 'self-start' so this column matches the left column's height */}
        </div>
      </div>
    </section>
  );
}
