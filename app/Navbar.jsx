import React from "react";
import BrushStroke from "./components/svgComponents/BrushStroke";

export default function Navbar() {
  return (
    <div className="fixed top-0 w-full bg-transparent h-10 border-b-2 text-black font-bold border-white/10 z-10">
      <div className="flex h-full items-center px-3 md:px-10 justify-between">
        <div>
          <a href="/" className="group">
            <BrushStroke
              variant={2}
              text={"RUPYALELO"}
              className={
                "transition-all duration-300 bg-right bg-[length:0%_100%] hover:bg-[length:100%_100%] px-3"
              }
            />
          </a>
        </div>
        <div className=" md:flex space-x-4 md:static hidden">
          <a href="/about" className="group">
            <BrushStroke
              variant={2}
              text={"ABOUT US"}
              className={
                "transition-all duration-300 bg-right bg-[length:0%_100%] hover:bg-[length:100%_100%] px-3"
              }
            />
          </a>
          <a href="/contact" className="group">
            <BrushStroke
              variant={2}
              text={"CONTACT US"}
              className={
                "transition-all duration-300 bg-right bg-[length:0%_100%] hover:bg-[length:100%_100%] px-3"
              }
            />
          </a>
          <a href="/faq" className="group">
            <BrushStroke
              variant={2}
              text={"FAQ"}
              className={
                "transition-all duration-300 bg-right bg-[length:0%_100%] hover:bg-[length:100%_100%] px-3"
              }
            />
          </a>
          <a href="/legal" className="group">
            <BrushStroke
              variant={2}
              text={"LEGAL"}
              className={
                "transition-all duration-300 bg-right bg-[length:0%_100%] hover:bg-[length:100%_100%] px-3"
              }
            />
          </a>
          
        </div>
      </div>
    </div>
  );
}
