import React from 'react'
import Connectory from './svgComponents/Connectory'
import Scene from './Scene'
import StarSvg from './svgComponents/StarSvg'
import StarComponents from './svgComponents/StarComponents'

export default function Home2() {
  return (
    <section className="two">
        <div className="contain relative">
            <div className=' grid grid-cols-2 w-full items-center'>
                <div className=' relative w-full px-10'>
                    <Scene/>
                    <img className=' w-full'  src="/helix-decoration.svg" alt="" />
                </div>
                <div className=' w-full border-l border-white/40 mx-10 h-[95%] my-4 grid grid-rows-2'>
                    <div className=' w-full h-full relative'>
                        <h1 className=" font-hardbop scrollStretch relative font-bold text-[253px] mx-4 h-fit w-fit">
                            YOUR NEXUS
                            <div className=' absolute bottom-25 -right-5 w-16 h-16'>
                            <StarComponents/>
                            </div>
                            <div className=' absolute bottom-30 -right-15 w-14 h-14'>
                            <StarComponents val={8}/>
                            </div>
                        </h1>
                        
                    </div>
                    <div className='h-full w-full border-t border-t-white/40 mx-4'>

                    </div>
                </div>
            </div>

                  {/* <div className="">
                    <h1 className=" font-hardbop scrollStretch font-bold text-[253px]">Entry Point</h1>
                    <h1 className=" font-hardbop scrollStretch font-bold h-full w-[70vw]">
                      <SvgComponentAnimation>
                        <NexusCardSvg />
                      </SvgComponentAnimation>
                    </h1>
                  </div> */}
    
                  {/* <Scene/> */}
                  {/* <Slim/>  */}
    
        </div>
    </section>
  )
}
