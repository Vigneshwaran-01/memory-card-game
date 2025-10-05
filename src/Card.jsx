import React from 'react'

export default function Card({value,flipped,matched,onclick}) {
  return (
   <div
    onClick={onclick}
   className='bg-emerald-600 text-white w-40 h-26 rounded-lg flex justify-center items-center cursor-pointer'>
        {flipped ||matched ? <h1>{value}</h1>:<img src='./vite.svg' />}
   </div>


  )
}
