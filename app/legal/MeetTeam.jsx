"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import InfoSection from "../components/InfoSection";
import Scene from "../components/modelImpl/Scene";
import Panel from "../components/Panel";

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);
export default function MeetTeam() {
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
      });
    });

    return () => ctx.revert();
  }, []);

  const stories = [
    {
      text: "TERMS & CONDITIONS",
      description: `By accessing or using Rupyalelo, you agree to comply with these Terms & Conditions. Our platform acts as a digital lending facilitation service connecting users with verified financial partners.
Users must provide accurate information during the application process. Any misuse, false information, or unauthorized activity may result in rejection or suspension of access.
Loan approvals, interest rates, and final decisions are subject to partner lender policies and eligibility criteria.`,
    },
    {
      text: "Privacy Policy",
      description: `Rupyalelo values your privacy and is committed to protecting your personal information.
We collect only necessary information such as name, contact details, and financial data required to process loan applications. Your data is securely stored and shared only with verified lending partners for application processing.
We do not sell or misuse personal information. Appropriate security measures are implemented to protect user data from unauthorized access.`,
    },
    {
      text: "Disclaimer & User Agreement",
      description: `Rupyalelo is a loan facilitation platform and does not directly provide loans. All financial decisions, approvals, and disbursals are managed by partner financial institutions.
Users are advised to review all loan terms carefully before acceptance. Rupyalelo is not responsible for decisions made by partner lenders or any financial outcomes resulting from loan agreements.`,
    },
    {
      text: "Cancellation & Refund Policy",
      description: `Rupyalelo does not charge users for basic application access. Any applicable service charges, if introduced, will be clearly communicated before payment.
Refunds, if applicable, will be processed according to partner lender policies and timelines. Users may contact support for assistance regarding cancellations or disputes.`,
    },
    {
      text: "User Responsibilities",
      description: `Users agree to: \n
1. Provide accurate and updated information \n
2. Use the platform for lawful purposes only \n
3. Maintain confidentiality of personal account details \n
4. Avoid misuse or fraudulent activity \n
Failure to comply may result in restricted access to services.`,
    },
    {
      text: "CONTACT FOR LEGAL QUERIES",
      description: `For any questions related to our policies, please contact:\n
Email: support@rupyalelo.com \nPhone: +91 XXXXX XXXXX`,
    },
  ];

  return (
    <section className="two">
      <div className="contain">
        {/* 3. Attach containerRef to your main flex wrapper */}
        <div ref={containerRef} className="w-full  h-full relative flex">
          <div ref={imageRef} className="w-1/2 h-fit font-brok  flex relative">
            <div className=" flex flex-col mt-20 leading-none text-[200px]">
              <h1>Terms</h1>
              <h1>& Policies</h1>
            </div>
            
          </div>
          <div className="w-1/2 border-r-2 border-r-white/40 px-4">
            <InfoSection stories={stories} />
          </div>
        <Panel image={"/Frame3.png"}/>
          {/* 4. Removed 'self-start' so this column matches the left column's height */}
        </div>
      </div>
    </section>
  );
}
