import React from 'react'
import TestimonialSvg from './svgComponents/TestimonialSvg'
import SvgComponentAnimation from './svgComponents/SvgComponentAnimation'
import CircularGallery from './CircularGallery'
import ImageTrail from './ImageTrial'

export default function Home7() {
  return (
    <section className="seven">
      <div className="contain relative bg-[#FA9F42] h-full ">
        <ImageTrail
            className='z-50 bg-[#FA9F42] w-full h-full'
            items={[
              "/card-1.png",
              "/card-2.png",
              "/home.png",
              // ...
            ]}
            variant="1"
          />
      </div>
    </section>
  )
}
