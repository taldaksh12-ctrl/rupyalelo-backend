import React from "react";
import Scene from "../components/modelImpl/Scene";
import StarComponents from "../components/svgComponents/StarComponents";
import { FaCheck } from "react-icons/fa";
import { FaRupeeSign } from "react-icons/fa";
import { FaUserTie } from "react-icons/fa";
import HelixSvg from "../components/svgComponents/HelixSvg";

export default function VideoSection() {
  const fovMap = {
      "xs":65,
      "sm": 65,
      "md": 70,
      "lg": 50,
      "xl": 55,
      "2xl":60
    }
  return (
    <section className="two">
      <div className="contain relative">
        <div className=" md:grid flex flex-col-reverse md:grid-cols-2 w-full">
          <div className=" relative w-full h-full bg-helix bg-contain bg-no-repeat  bg-center">
            <Scene additionalStyle="w-full h-full " fovMap={fovMap} zoom={10} url="https://agrim-notice.s3.ap-south-1.amazonaws.com/images/SL_3)+Rupay+lelo(2.2).mp4"/>
          </div>
          <div className=" w-full md:border-l-2 border-white/40 md:h-[95%] h-fit md:m-10 md:grid md:grid-rows-2 flex flex-col">
            <div className=" w-full h-full relative">
              <h1 className=" font-brok scrollStretch relative leading-none text-6xl md:text-[9vw] m-4 h-fit w-fit">
                WHY RUPYALELO?
                <div className=" absolute w-6 h-6 bottom-2 -right-5 md:bottom-25 md:-right-5 md:w-16 md:h-16">
                  <StarComponents />
                </div>
                <div className=" absolute w-6 h-6 bottom-6 -right-9 md:bottom-30 md:-right-15 md:w-14 md:h-14">
                  <StarComponents val={8} />
                </div>
              </h1>
            </div>
            <div className="md:h-full text-white w-full border-t border-t-white/40 md:mx-4 flex md:flex-row-reverse">
              <ul className="md:mr-12 font-medium lg:text-xl xl:text-2xl  2xl:text-3xl mt-5 md:mt-20">
                <li className=" flex gap-2">
                  {" "}
                  <FaCheck /> QUICK DIGITAL APPROVALS
                </li>
                <li className=" flex gap-2">
                  {" "}
                  <FaRupeeSign /> TRANSPARENT PRICING
                </li>
                <li className=" flex gap-2">
                  {" "}
                  <FaUserTie /> DEDICATED PARTNER NETWORK
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
