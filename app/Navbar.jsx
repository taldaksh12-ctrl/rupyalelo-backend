import React from "react";
import BrushStroke from "./components/svgComponents/BrushStroke";

const NAV_LINKS = [
  { href: "/",        label: "RUPYALELO" },
  { href: "/about",   label: "ABOUT US"  },
  { href: "/contact", label: "CONTACT US"},
  { href: "/faq",     label: "FAQ"       },
  { href: "/legal",   label: "LEGAL"     },
];

const BRUSH_CLASS =
  "transition-all duration-300 bg-right bg-[length:0%_100%] hover:bg-[length:100%_100%] px-3";

export default function Navbar() {
  function handleNav(e, href) {
    e.preventDefault();
    if (window.location.pathname === href) {
      // Already on this page — snap to top then hard reload
      window.scrollTo({ top: 0, behavior: "instant" });
      window.location.reload();
    } else {
      window.location.href = href;
    }
  }

  return (
    <div className="fixed top-0 w-full bg-transparent h-10 border-b-2 text-black font-bold border-white/10 z-10">
      <div className="flex h-full items-center px-3 md:px-10 justify-between">

        {/* Logo */}
        <a href="/" onClick={(e) => handleNav(e, "/")} className="group">
          <BrushStroke variant={2} text="RUPYALELO" className={BRUSH_CLASS} />
        </a>

        {/* Desktop links */}
        <div className="md:flex space-x-4 md:static hidden">
          {NAV_LINKS.slice(1).map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={(e) => handleNav(e, href)}
              className="group"
            >
              <BrushStroke variant={2} text={label} className={BRUSH_CLASS} />
            </a>
          ))}
        </div>

      </div>
    </div>
  );
}