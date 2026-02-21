import React from 'react'

export default function ContentAccordion({que, ans,index}) {

  return (
    <div className='flex p-6 gap-4 bg-black'>
      <div className='text-white'>
        {index}
      </div>
        <div>
            <h1 className=' text-white'>{que}</h1>
            <p className=' text-[#FFFFFF99]'>{ans}</p>
        </div>
    </div>
  )
}
