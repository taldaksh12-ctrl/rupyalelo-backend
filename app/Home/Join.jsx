import React from 'react';
import Link from 'next/link';
import { MdArrowForward } from "react-icons/md";

function Join() {
  return (
    <div className="fixed bottom-25 right-5 md:bottom-10 md:right-10 z-50">
      <Link href="/contact" className="block outline-none">
        <button className="
          group relative flex flex-col justify-between items-start 
          bg-black text-white transition-all duration-300 shadow-2xl
          /* Mobile Sizes (Increased by 50%) */
          w-[270px] h-[90px] p-4
          /* Tablet/Desktop Sizes (Increased by 50% from 240px to 360px) */
          md:w-[360px] md:h-[120px] md:p-6
          /* Interactivity */
          hover:bg-[#1a1a1a] hover:scale-[1.02] active:scale-95 cursor-pointer
        ">
          
          {/* Top Right Icon */}
          <div className="w-full flex justify-end">
            <div className="
              border border-white/40 rounded-full flex items-center justify-center 
              transition-all duration-300 group-hover:bg-white group-hover:text-black
              p-1.5 md:p-2 
            ">
              <MdArrowForward className="text-base md:text-2xl" />
            </div>
          </div>

          {/* Bottom Left Text */}
          <span className="
            font-normal tracking-tight font-brok leading-none
            text-3xl md:text-5xl
          ">
            JOIN
          </span>
          
        </button>
      </Link>
    </div>
  );
}

export default Join;