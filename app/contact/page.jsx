
import React from "react";
import HeroSub from "../SharedComponent/HeroSub";
import ContactInfo from "./ContactInfo";
import ContactForm from "./Form";
import Location from "./OfficeLocation";
import SvgComponentAnimation from "../components/svgComponents/SvgComponentAnimation";
import Contact from "../components/svgComponents/Contact";
export const metadata = {
  title: "Contact | SassCandy",
};

const page = () => {
  const breadcrumbLinks = [
    { href: "/", text: "Home" },
    { href: "/contact", text: "Contact" },
  ];
  return (
    <>
    <div className="bg-[#2563EB]">


      <SvgComponentAnimation className=" w-full h-full p-2 relative overflow-visible">
        <Contact/>
      </SvgComponentAnimation>
      <ContactInfo />
      <Location />
      <ContactForm />
          </div>
    </>
  );
};

export default page
