import React from 'react'
import SvgComponentAnimation from './svgComponents/SvgComponentAnimation'
import HomeBanner from './svgComponents/HomeBanner'
import NexusCardSvg from './svgComponents/NexusCardSvg'
import Zigsvg from './svgComponents/Zigsvg'
export default function Home1() {
  return (
    <>
        <section className="one">
            <div className="contain ">
              <div className='w-full h-full relative flex items-center justify-center'>
                <SvgComponentAnimation className=" w-full h-full overflow-visible py-4" >
                    <HomeBanner/>
                </SvgComponentAnimation>
              </div>
              <div className='absolute top-[55%] left-[60%] scale-125'>
                <Zigsvg/>
              </div>
            </div>
          </section>
    </>
  )
}
