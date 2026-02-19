import React from 'react'

export default function BrushStroke({className, variant,text, textClassName}) {
    const variants = ['bg-brush1', 'bg-brush2'];
  return (
    <div className={`${className} ${variants[variant]} bg-cover bg-no-repeat bg-center flex items-center justify-center`}>
      <h1 className={textClassName}>{text}</h1>
    </div>
  )
}
