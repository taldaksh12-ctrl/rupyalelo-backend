import React from "react";
import ContentAccordion from "./ContentAccordion";
import AccordionCard from "./AccordionCard";

export default function FaqSection({ heading = '', items = [] }) {
    
  return (
    <div>
      <AccordionCard items={items} heading={heading}/>
    </div>
  );
}
