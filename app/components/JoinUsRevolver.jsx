"use client";
import { useState } from "react";
import LogoLoop from "./LogoLoop";
import EmployeePopup from "./EmployeePopup";
import EMPLOYEE_PROFILES from "./EmployeeProfile";
import { useScreenSize } from "@/app/hooks/useScreenSize";

/* imageLogos — keys must match the keys in employeeProfiles.js exactly */
const imageLogos = [
  { src: "/emp/e1.webp", alt: "Samridhi Khurana", href: "/", name: "Samridhi Khurana", designation: "LEGAL-MANAGER"  },
  { src: "/emp/e2.webp", alt: "Anil Verma",        href: "/", name: "Anil Verma",        designation: "SALES-HEAD"     },
  { src: "/emp/e3.webp", alt: "Rajiv Mohan",       href: "/", name: "Rajiv Mohan",       designation: "VP-PROJECTS"    },
  { src: "/emp/e4.jpg",  alt: "Ajeet Srivastav",   href: "/", name: "Ajeet Srivastav",   designation: "MARKETING-HEAD" },
  { src: "/emp/e5.webp", alt: "Amit Mittal",       href: "/", name: "Amit Mittal",       designation: "FOUNDER"        },
  { src: "/emp/e7.jpeg", alt: "Pradeep Arora",     href: "/", name: "Pradeep Arora",     designation: "CXO"            },
];

export default function JoinUsRevolver() {
  const screenSize = useScreenSize();
  const [activeEmployee, setActiveEmployee] = useState(null);

  const logoHeight = screenSize === "xs" ? 90 : 180;
  const gap        = screenSize === "xs" ? 20 : 60;

  /* renderItem — intercepts each photo slot.
     e.preventDefault() stops the href="/", then looks up the
     full profile from employeeProfiles.js by matching item.src */
  const renderItem = (item) => (
    <button
      onClick={(e) => {
        e.preventDefault();
        const profile = EMPLOYEE_PROFILES[item.src];
        if (profile) setActiveEmployee(profile);
      }}
      style={{
        background: "none",
        border: "none",
        padding: 0,
        cursor: "pointer",
        display: "block",
        lineHeight: 0,
      }}
      aria-label={`View ${item.name}'s profile`}
    >
      <img
        src={item.src}
        alt={item.alt}
        draggable={false}
        style={{
          height: logoHeight,
          width: "auto",
          display: "block",
          objectFit: "cover",
          objectPosition: "top center",
          pointerEvents: "none",
          WebkitUserDrag: "none",
        }}
      />
    </button>
  );

  return (
    <div className="h-fit w-full">
      <LogoLoop
        logos={imageLogos}
        speed={100}
        direction="right"
        logoHeight={logoHeight}
        gap={gap}
        hoverSpeed={2}
        scaleOnHover
        fadeOutColor=""
        ariaLabel="Our team"
        renderItem={renderItem}
      />

      {/* Popup — only mounts when an employee is selected */}
      {activeEmployee && (
        <EmployeePopup
          employee={activeEmployee}
          onClose={() => setActiveEmployee(null)}
        />
      )}
    </div>
  );
}