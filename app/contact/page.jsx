
import React from "react";
import HeroSub from "../SharedComponent/HeroSub";
import ContactInfo from "./ContactInfo";
import ContactForm from "./Form";
import Location from "./OfficeLocation";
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
      <HeroSub
        title="Contact Us"
        description="Discover a wealth of insightful materials meticulously crafted to provide you with a comprehensive understanding of the latest trends."
        breadcrumbLinks={breadcrumbLinks}
      />
      <ContactInfo />
      <Location />
      <ContactForm />
    </>
  );
};

export default page
