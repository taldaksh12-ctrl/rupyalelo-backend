import React from 'react'
import Hero from './Hero'
import VideoSection from './VideoSection'
import HowItWorks from './HowItWorks'
import WhatWeProvide from './WhatWeProvide'
import LoanCalculator from './LoanCalculator'
import TrustUs from './TrustUs'
import Testimonials from './Testimonials'
import ApplyNow from './ApplyNow'
import Join from './Join'

export default function HomePage() {
  return (
    <>
    <Hero/>
    <Join/>
    <VideoSection/>
    <HowItWorks/>
    <WhatWeProvide/>
    <LoanCalculator/>
    <TrustUs/>
    <Testimonials/>
    <ApplyNow/>
    </>
  )
}
