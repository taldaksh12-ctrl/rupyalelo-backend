import React from 'react';
import Link from 'next/link';
import { MdArrowForward } from "react-icons/md";

function Join({ position = "", text = "JOIN", link="" }) {
  return (
    <div className={`${position}`}>
      <Link href={link} className="block outline-none">
        <button className="
          group relative flex flex-col justify-between items-start 
          bg-black text-white transition-all duration-300 shadow-2xl
          border border-white/10 overflow-hidden
          
          /* Mobile Sizing (Approx. half of original) */
          w-[135px] h-[55px] p-2
          
          /* Desktop Sizing (Locked 200x90) */
          md:w-[200px] md:h-[90px] md:p-4
          
          /* Interactivity */
          hover:bg-[#111] hover:border-white/30 active:scale-95 cursor-pointer
        ">
          
          {/* Top Right Icon Container */}
          <div className="w-full flex justify-end">
            <div className="
              border border-white/40 rounded-full flex items-center justify-center 
              transition-all duration-300 group-hover:bg-white group-hover:text-black
              /* Circle size: tiny on mobile, standard on desktop */
              w-4 h-4 md:w-8 md:h-8
            ">
              <MdArrowForward className="text-[10px] md:text-xl -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
            </div>
          </div>

          {/* Bottom Left Text */}
          <div className="w-full text-left">
            <span className="
              block font-normal tracking-tighter font-brok leading-[0.7] uppercase
              /* Font size: 2xl on mobile fits the 55px height, 5xl for desktop */
              text-2xl md:text-5xl
            ">
              {text}
            </span>
          </div>
          
        </button>
      </Link>
    </div>
  );
}

export default Join;