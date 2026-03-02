'use client'

import { useEffect, useRef } from 'react'

// Detect Safari 13+ with HEVC alpha support
// Must run client-side only (accesses window/navigator)
function supportsHEVCAlpha() {
  if (typeof window === 'undefined') return false
  const ua = window.navigator.userAgent.toLowerCase()
  const isSafari =
    ua.includes('safari') &&
    !ua.includes('chrome') &&
    ua.includes('version/')
  const hasMediaCapabilities = !!(
    navigator.mediaCapabilities?.decodingInfo
  )
  return isSafari && hasMediaCapabilities
}

function TransparentVideo({ webm, mov, className }) {
  const videoRef = useRef(null)

  useEffect(() => {
    if (!videoRef.current) return
    // Set src via JS so the browser never tries the wrong format
    videoRef.current.src = supportsHEVCAlpha() ? mov : webm
    // Manually trigger play after src is set (needed in some Safari versions)
    videoRef.current.load()
    videoRef.current.play().catch(() => {
      // Autoplay was blocked — silently ignore (requires user gesture)
    })
  }, [mov, webm])

  return (
    <video
      ref={videoRef}
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      disablePictureInPicture
      className={className}
      // Transparent background in all browsers
      style={{ background: 'transparent' }}
    />
  )
}

function CurrencyView({ className }) {
  return (
    <div className={`${className} absolute`}>

      {/* Front Video */}
      <TransparentVideo
        mov="/currency.mov"
        webm="/currency.webm"
        className="absolute outline-none"
      />

      {/* Background Video */}
      <TransparentVideo
        mov="/currencyFull.mov"
        webm="/currencyFull.webm"
        className="absolute -z-50 2xl:left-7 md:left-3 left-3 lg:left-5 xl:left-6 outline-none"
      />

    </div>
  )
}

export default CurrencyView