"use client";
import React from "react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ReactLenis } from "lenis/react";
import ParallelRight from "./ParallelRight";
import ParalledLeft from "./ParallelLeft";
export default function page() {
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
  const fairPractices = [
    {
      text: "1. PREAMBLE",
      description: `This Fair Practices Code (“FPC”) is adopted by Agrim Fincap Private Limited, a Non-Banking Financial Company – Investment and Credit Company (NBFC-CoR), Non-Deposit Taking, Non-Systemically Important, in conformity with the regulatory framework prescribed by the Reserve Bank of India (“RBI”). As a regulated NBFC functioning under the Master Direction – Non-Banking Financial Company – Scale Based Regulation (SBR), 2023 and subsequent amendments, the Company recognises its responsibility to ensure that every stage of its lending operations is governed by transparency, fairness, ethical conduct, and a steadfast commitment to customer protection.
\n The Company acknowledges that fair conduct is not merely a regulatory requirement but a foundational element of responsible financial intermediation. This Code sets out a comprehensive system of principles, behavioural standards, and operational expectations to guide all employees, officers, authorised agents, outsourced partners, Digital Lending Apps (DLAs), Loan Service Providers (LSPs), and any person or entity engaged on behalf of the Company.`,
    },
    {
      text: "2. PURPOSE AND GUIDING PHILOSOPHY",
      description: `The FPC aims to embed a culture of fairness across all facets of the credit lifecycle. The Company is committed to ensuring that customers are dealt with ethically, courteously, and transparently from the moment of first interaction until final closure of the loan. Every procedure, decision and communication shall be consistent with the principles of equity, non-discrimination, integrity, and regulatory compliance.
      \n The Company’s lending philosophy is driven by responsible credit practices, customer-centricity, and protection of borrowers from unfair treatment or misrepresentation. This Code is intended to enhance customer trust, strengthen internal governance, and ensure that the Company remains aligned with the highest standards of prudential and conduct regulation applicable to NBFC-CoR ND–NSI entities.`,
    },
    {
      text: "3. APPLICABILITY AND COVERAGE",
      description: `To empower people with quick, transparent, and secure financial solutions through a fully digital ecosystem.
We aim to make borrowing simple by reducing paperwork, improving processing speed, and ensuring complete clarity in pricing and terms.`,
    },
    {
      text: "4. GOVERNANCE, OVERSIGHT, AND RESPONSIBILITY",
      description: `The Board of Directors of Agrim Fincap Private Limited bears ultimate responsibility for approving, reviewing, and supervising the implementation of this Code. The Board shall ensure that the principles laid down herein are embedded in the Company’s internal policies, operating procedures, and compliance frameworks.
      \n The Compliance Officer of the Company shall oversee adherence to the Code, monitor regulatory updates, ensure that deviations are rectified promptly, and submit periodic compliance reports to the Board. Internal Audit shall independently review adherence to the FPC across departments, channels and partners, including third-party LSPs, collection agencies, and digital platforms.
      \n The Company accepts full responsibility for the actions of its employees, officers, agents, and outsourced representatives and acknowledges that outsourcing does not dilute or transfer its regulatory obligations.`,
    },
    {
      text:'5. PRINCIPLES OF NON-DISCRIMINATORY AND ETHICAL LENDING',
      description: `Agrim Fincap Private Limited shall evaluate every loan application strictly on merits, without discrimination based on religion, caste, gender, marital status, sexual orientation, disability, age (except as relevant to credit assessment), political affiliation or similar grounds. 
      \n Lending decisions shall be guided solely by considerations of repayment capacity, creditworthiness, adherence to KYC standards, internal underwriting norms, and regulatory stipulations. The integrity and dignity of every customer shall be maintained at all times, and no applicant shall be discouraged or denied consideration for reasons other than bona fide business and risk considerations.`
    },
    {
      text:`6. TRANSPARENCY IN LOAN APPLICATION AND ASSESSMENT`,
      description:`The Company shall provide prospective borrowers with clear, comprehensible and complete information regarding eligibility conditions, documentation requirements, fees, charges, interest rates, KYC norms, and grievance redressal. Application forms, whether physical or digital, shall incorporate a disclosure framework that ensures borrowers understand the nature of the loan product they are applying for and the terms that would govern it. 
      \n Customers shall receive acknowledgment of their application along with an indicative timeline for processing. Verification of details shall be undertaken promptly and professionally. If additional information or clarification is required, applicants shall be informed without delay, ensuring that no applicant is prejudiced by uncertainty or lack of communication.`
    },
    {
      text:`7. SANCTION, DOCUMENTATION, AND DISBURSEMENT PRACTICES`,
      description:`Upon approval of a loan, the Company shall issue a formal Sanction Letter, conveying in unequivocal terms the sanctioned amount, interest rate expressed in annualised form, processing fees, additional charges, instalment schedule, repayment obligations, penal charges, and all other components of the total cost of credit.
      \n A Key Fact Statement (KFS) shall be furnished in accordance with RBI’s digital lending norms, ensuring that every borrower is able to understand the financial implications of the credit facility. A complete, duly executed copy of the loan agreement shall be provided to the borrower free of charge.
      \n The Company shall strictly comply with RBI’s requirement that all disbursements must be made directly into the borrower’s bank account and that all repayments must flow directly into the Company’s designated bank account. No third-party, pool, or intermediary account shall be used. LSPs shall not collect charges on behalf of the Company, and all fees shall be disclosed transparently before execution of the loan.`
    },
    {
      text:`8. CONDUCT AFTER DISBURSEMENT AND BORROWER RIGHTS`,
      description:`The Company shall ensure that any modification in the terms and conditions of the loan, including interest rates, charges, or repayment schedules, is communicated to the borrower in writing in advance. No unilateral change shall be effected without proper notice. 
      \n Borrowers shall have unrestricted access to their loan documents, account statements, repayment ledgers, and transaction records. Upon request, the Company shall provide copies of these documents within a reasonable timeframe.
      \n Any additional charges shall be levied only with explicit borrower consent. No hidden fees, undisclosed terms, or retrospective charges shall be imposed.
      \n The Company and its service providers shall not initiate any automatic debits, e-mandates, UPI collect requests, or payment instructions without explicit, prior and verifiable customer consent, in full conformity with RBI norms. Any unauthorised or forced debit shall be strictly prohibited.`
    },
    {
      text:'9. INTEREST, CHARGES, AND PENAL AMOUNTS',
      description:`Interest rates and charges levied by the Company shall strictly adhere to the Board-approved Interest Rate Policy. All interest shall be disclosed in annualised terms (APR). Penal charges, if applicable, shall be computed only on the overdue amount and not on the entire outstanding amount, in accordance with RBI’s 2023–24 guidelines. 
      \n 
The Company shall maintain complete transparency regarding its pricing structure. Borrowers shall be informed of all charges at the time of sanction, and no component of pricing shall be concealed or misrepresented.`
    },{
      text:`
10. Fair Conduct in Communication and Customer Interactions`,
description:`All communications with customers, whether by employees, tele-callers, field staff, LSPs, or any authorised entity, shall be courteous, professional, and respectful. The purpose of every call or visit shall be clearly stated.
 
\n 
The privacy of customers shall be respected at every stage. Tele-calling shall comply with DND norms, and calls shall be placed only during reasonable hours.
\n The Company shall ensure that call recordings, digital interactions, and customer data logs are maintained strictly in accordance with RBI’s digital lending and data governance framework, with appropriate safeguards to prevent misuse.`
    },
    {
      text:`11. COLLECTION, RECOVERY AND DIGNIFIED TREATMENT OF CUSTOMERS`,
      description:`Agrim Fincap Private Limited shall ensure that its collection processes uphold dignity and restraint. Recovery personnel and authorised agents shall identify themselves unequivocally and shall carry identification issued by the Company. 
      \n Recovery efforts shall not involve intimidation, harassment, coercion, public humiliation, or interference with the borrower’s family or workplace. Field visits and recovery activities shall be conducted only during the window permitted by RBI (currently 8:00 AM to 7:00 PM) unless specific regulatory exceptions apply. 
      \n Recovery personnel engaged through third-party agencies shall be subject to strict due diligence, training, supervision, and monitoring. The Company shall remain fully liable for their conduct and shall undertake periodic audits, including review of call recordings and field logs, to ensure adherence to ethical standards.`
    },{
      text:`12. Grievance Redressal and Customer Protection Mechanism`,
      description:`The Company shall maintain a structured, time-bound grievance redressal mechanism accessible through email, phone, physical correspondence, and digital platforms including the Company’s website and DLAs. Complaints shall be acknowledged promptly and resolved within timelines consistent with internal policy and RBI directives.
 
 \n A Nodal Officer shall be appointed under the RBI Integrated Ombudsman Scheme to oversee grievance management, ensure timely escalations, and maintain detailed records. If a complaint remains unresolved for more than 30 days, the customer shall be informed of their right to approach the RBI Ombudsman.
 \. The Company shall display details of the grievance mechanism at its offices, website, and digital interfaces, ensuring that borrowers are aware of their rights.     `
    },{
      text:`13. DATA PROTECTION, CONFIDENTIALITY AND RESPONSIBLE USE OF INFORMATION`,
      description:`Customer data shall be collected, processed, stored, and shared strictly in accordance with the Information Technology Act, the SPDI Rules, and RBI’s Digital Lending data governance framework. Access to customer data shall be granted only on a need-to-know basis and solely for lawful business purposes.
Borrower information shall not be shared with third parties except with explicit borrower consent or when required by law, regulatory authorities, credit bureaus, or partners engaged for legitimate credit operations. 
\n The Company shall maintain strong cybersecurity systems, encryption protocols, and internal controls to ensure data confidentiality.
 
\n LSPs and digital platforms acting on behalf of the Company shall not store or use customer data except in a manner expressly permitted under RBI guidelines.
`
    },{
      text:`14. OVERSIGHT OF LSPS, OUTSOURCED PARTNERS, AND DIGITAL PLATFORMS`,
      description:`Recognising that outsourcing is an extension of the Company’s operations, Agrim Fincap Private Limited shall ensure that every LSP, collection agency, tele calling partner, technology service provider, and DLA operates strictly within the framework of this FPC, the Company’s Outsourcing Policy, and RBI’s Outsourcing Directions.
 \n All partners shall undergo continuous monitoring, risk assessment, compliance checks, and behavioural audits. Agreements with such partners shall explicitly bind them to the principles of fairness, transparency, data confidentiality, and ethical conduct.
`
    },{
      text:`
15. Internal Control, Monitoring, Record-Keeping and Review`,
description:`Compliance with this Code shall be reviewed periodically through internal audit, compliance checks, MIS reporting, and Board-level oversight. The Company shall maintain complete documentation and audit trails, including sanction letters, KFS, digital consents, call recordings, agent logs, and grievance records, for durations mandated by RBI.\n The FPC shall be reviewed annually or sooner if required due to regulatory developments, operational changes, or supervisory observations. Amendments shall become effective only upon approval by the Board of Directors, and the latest version shall always be made available at the Company’s Corporate Office at Noida and on its website.
`
    }
  ];
  return (
    <>
      <ReactLenis root ref={lenisRef} options={{ autoRaf: false }}>
        <main ref={containerRef}>
          <ParalledLeft
            stories={fairPractices}
            heading1={"Fair"}
            heading2={"Policies"}
          />
          <ParallelRight stories={stories} />
        </main>
      </ReactLenis>
    </>
  );
}
