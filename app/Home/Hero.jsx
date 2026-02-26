import React from "react";
import SvgComponentAnimation from "../components/svgComponents/SvgComponentAnimation";
import HomeBanner from "../components/svgComponents/HomeBanner";
import CurrencyView from "./CurrencyView";
import { useScreenSize } from "@/app/hooks/useScreenSize";
import MobileBanner from "../components/svgComponents/MobileBanner";
import DesktopBanner from "../components/svgComponents/DesktopBanner";
// import Currency from './models/Currency'
export default function Hero() {
  const screenSize = useScreenSize();

  return (
    <>
      <section className="one">
        <div className="contain !p-0">
          <div className="w-full h-full relative flex items-center justify-center">
            {screenSize=='xs'?<MobileBanner/>:<DesktopBanner/>}
            <CurrencyView className={'md:w-[70%] md:h-full md:top-[20%] md:left-1/5 h-full w-full top-[80%] -left-1/4 scale-125'}/>
          </div>
          
        </div>
      </section>
    </>
  );
}
