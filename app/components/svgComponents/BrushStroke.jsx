import React from 'react'

export default function BrushStroke({className, variant, text, textClassName}) {
    const variants = ['bg-brush1', 'bg-brush2', 'bg-brush3'];
    
    return (
        <div className={`flex items-center justify-center bg-no-repeat ${variants[variant]} ${className}`}>
            <h1 className={textClassName}>{text}</h1>
        </div>
    )
}