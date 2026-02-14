import React from 'react'
import Slim from './Slim'

export default function SlimGroup() {
  return (
    <div className='grid grid-cols-2 
     grid-rows-2 gap-4 w-fit'>
      <Slim>
        <div className='w-40 h-64 bg-black'>
            <div className='text-white flex flex-col justify-between h-full p-4 text-sm'>
                <p>1</p>
                <h1>Some Random values</h1>
            </div>
        </div>
      </Slim>
      <Slim>
        <div className='w-40 h-64 bg-black'>
            <div className='text-white flex flex-col justify-between h-full p-4 text-sm'>
                <p>2</p>
                <h1>Some Random values</h1>
            </div>
        </div>
      </Slim><Slim>
        <div className='w-40 h-64 bg-black'>
            <div className='text-white flex flex-col justify-between h-full p-4 text-sm'>
                <p>3</p>
                <h1>Some Random values</h1>
            </div>
        </div>
      </Slim><Slim>
        <div className='w-40 h-64 bg-black'>
            <div className='text-white flex flex-col justify-between h-full p-4 text-sm'>
                <p>4</p>
                <h1>Some Random values</h1>
            </div>
        </div>
      </Slim>
    </div>
  )
}
