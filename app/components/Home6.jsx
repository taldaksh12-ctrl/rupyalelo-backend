import React from 'react'
import TestimonialSvg from './svgComponents/TestimonialSvg'
import SvgComponentAnimation from './svgComponents/SvgComponentAnimation'
import CircularGallery from './CircularGallery'

export default function Home6() {
  return (
    <section className="six">
      <div className="contain relativeflex flex-col items-center justify-center">
        <div className="w-full h-full relative flex items-center justify-center">
          <SvgComponentAnimation className=" w-full">
              <TestimonialSvg />
            </SvgComponentAnimation>
        </div>
        <div className=''>
            <CircularGallery className=""/>
        </div>
      </div>
    </section>
  )
}
