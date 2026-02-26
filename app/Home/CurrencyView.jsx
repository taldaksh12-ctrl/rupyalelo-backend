import React from 'react'

function CurrencyView({className}) {
  return (
    <div className={`${className} absolute`}>
      
      <video
              autoPlay
              loop
              muted
              className="absolute "
            >
              <source src="/currency.webm" type="video/webm" />
            </video>
        <video
              autoPlay
              loop
              muted
              className="absolute -z-50 2xl:left-7 md:left-3 left-3 lg:left-5 xl:left-6  "
            >
              <source src="/currencyFull.webm" type="video/webm" />
            </video>
    </div>
  )
}

export default CurrencyView
