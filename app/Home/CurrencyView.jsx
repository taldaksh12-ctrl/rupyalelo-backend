import React from 'react'

function CurrencyView({className}) {
  return (
    <div className={`${className} absolute`}>
      
      {/* Front Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        webkit-playsinline="true" // Legacy support for older Safari
        preload="auto"
        disablePictureInPicture
        className="absolute outline-none"
      >
        <source src="/currency.mov" type="video/quicktime" />
        <source src="/currency.webm" type="video/webm" />
      </video>

      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        webkit-playsinline="true"
        preload="auto"
        disablePictureInPicture
        className="absolute -z-50 2xl:left-7 md:left-3 left-3 lg:left-5 xl:left-6 outline-none"
      >
        <source src="/currencyFull.mov" type="video/quicktime" />
        <source src="/currencyFull.webm" type="video/webm" />
      </video>

    </div>
  )
}

export default CurrencyView