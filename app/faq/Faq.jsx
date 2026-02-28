"use client";
import React, { useEffect, useRef } from "react";
import FaqSection from "./FaqSection";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CrossComponent from "../components/svgComponents/CrossComponent";

gsap.registerPlugin(ScrollTrigger);

export default function Faq() {
  const containerRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    // This code ONLY runs if the screen is wider than 768px
    mm.add("(min-width: 768px)", () => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top 5%",
        end: "bottom bottom",
        pin: imageRef.current,
        pinSpacing: true,
        pinReparent: true,
      });
    });

    return () => mm.revert();
  }, []);

  const s1 = [
    {
      heading: "General",
      accordion: [
        {
          value: " What services does your company provide?",
          content: [
            {
              que: "",
              ans: `We provide quick personal loans / salary advance loans to salaried professionals with minimal documentation and fast approval.`,
            },
          ],
        },
        {
          value: "How long does loan approval take?",
          content: [
            {
              que: "",
              ans: `Once eligibility and documents are verified, approval is usually granted within minutes.`,
            },
          ],
        },
        {
          value: "Is the process completely online?",
          content: [
            {
              que: "",
              ans: `Yes, the entire process is digital No branch visit is required`,
            },
          ],
        },
        {
          value: "Are there any hidden charges?",
          content: [
            {
              que: "",
              ans: `No, All charges are clearly disclosed before you confirm the loan.`,
            },
          ],
        },
      ],
    },
    {
      heading: "Eligibility",
      accordion: [
        {
          value: "Who can apply for a loan?",
          content: [
            {
              que: "",
              ans: `Salaried individuals with a regular monthly income can apply.`,
            },
          ],
        },
        {
          value: "What is the minimum salary requirement?",
          content: [
            {
              que: "",
              ans: `The minimum salary requirement depends on the company’s policy, but generally, applicants must earn at least ₹40,000 per month.`,
            },
          ],
        },
        {
          value: "What is the eligible age range?",
          content: [
            {
              que: "",
              ans: `Applicants generally between 21 and 50 years of age are eligible.`,
            },
          ],
        },
        {
          value: "Is a CIBIL score required?",
          content: [
            {
              que: "",
              ans: `Yes, a basic credit assessment is conducted The exact credit score requirement depends on internal policy`,
            },
          ],
        },
      ],
    },
    {
      heading: "Application & Documentation",
      accordion: [
        {
          value: "What documents are required?",
          content: [
            {
              que: "",
              ans: `PAN card, Aadhaar card, salary proof, and recent bank statements are required.`,
            },
          ],
        },
        {
          value: "Do I need to submit physical documents?",
          content: [
            {
              que: "",
              ans: `No. All documents can be uploaded online.`,
            },
          ],
        },
        {
          value: "How does the KYC process work?",
          content: [
            {
              que: "",
              ans: `We follow a secure digital KYC process for quick verification.`,
            },
          ],
        },
        {
          value: "Why can a loan application be rejected?",
          content: [
            {
              que: "",
              ans: `Applications may be rejected due to incomplete documents, low credit score, or not meeting eligibility criteria`,
            },
          ],
        },
      ],
    },
    {
      heading: "Loan Disbursal & Repayment",
      accordion: [
        {
          value: "How will I receive the loan amount?",
          content: [
            {
              que: "",
              ans: `The approved loan amount is directly transferred to your registered bank account.`,
            },
          ],
        },
        {
          value: "How do I repay the loan?",
          content: [
            {
              que: "",
              ans: `Repayment is done through EMI auto-debit or online payment options.`,
            },
          ],
        },
        {
          value: "What happens if I miss a payment?",
          content: [
            {
              que: "",
              ans: `Late payments may attract penalty charges and can impact your credit score.`,
            },
          ],
        },
        {
          value: "Can I repay the loan early?",
          content: [
            {
              que: "",
              ans: `Yes, prepayment is allowed however charges may apply as per company policy`,
            },
          ],
        },
      ],
    },
  ];

  return (
    <section className="!bg-[#2563EB] one">
      <div className="contain overflow-hidden">
        <div
          ref={containerRef}
          /* Added a gap for mobile spacing between title and FAQs */
          className="w-full h-full relative flex md:flex-row flex-col gap-12 md:gap-0 pt-12 md:pt-0"
        >
          {/* LEFT: Title Column */}
          <div
            ref={imageRef}
            /* Changed to center the title on mobile, removed 'sticky' to prevent GSAP conflicts */
            className="w-full md:w-1/2 flex items-center justify-center md:items-start relative md:mt-36 py-8 md:py-0"
          >
            {/* The Text - Adjusted font sizing for better scaling across devices */}
            <div className="flex flex-col leading-none font-brok text-white text-[25vw] md:text-[15vw] lg:text-[12vw] z-10 text-center md:text-left">
              <h1>FAQ</h1>
            </div>

            {/* Background Graphic - Centered on mobile, aligned correctly on desktop */}
            <div className="absolute inset-0 flex items-center justify-center md:justify-end -z-10 w-full h-full opacity-80 right-0">
              <CrossComponent className="w-[80%] md:w-full h-auto" />
            </div>
          </div>

          {/* RIGHT: The FAQ Column */}
          <div className="w-full md:w-1/2 md:top-20 h-fit relative px-4 pb-16 md:pb-0">
            <div className="flex flex-col items-center gap-4">
              {s1.map((item, key) => (
                <FaqSection
                  key={key}
                  heading={item.heading}
                  items={item.accordion}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}