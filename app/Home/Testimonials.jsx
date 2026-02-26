import React from 'react'
import TestimonialSvg from '../components/svgComponents/TestimonialSvg'
import SvgComponentAnimation from '../components/svgComponents/SvgComponentAnimation'
import CircularGallery from '../CircularGallery'

export default function Testimonials() {
  return (
    <section className="six">
      <div className="contain !p-0 md:p-8 relative flex flex-col items-center justify-center">
        <div className="w-full h-full relative flex items-center justify-center">
          <SvgComponentAnimation className=" w-full">
              <TestimonialSvg />
            </SvgComponentAnimation>
        </div>
        <div className='w-full border-t border-t-white/40 md:h-150 h-60 relative flex items-center justify-center '>
            <CircularGallery/>
        </div>
      </div>
    </section>
  )
}
