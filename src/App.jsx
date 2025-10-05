import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Board from './Board'
import Card from './Card'

function App() {
   let cardsData=[
  {
    id:1,
    flipped:false,
    value:"A",
    matched: false
  },
   {
    id:2,
    flipped:false,
    value:"B",
    matched: false
  },
   {
    id:3,
    flipped:false,
    value:"C",
    matched: false
  },
   {
    id:4,
    flipped:false,
    value:"D",
    matched: false
  },

   {
    id:5,
    flipped:false,
    value:"D",
    matched: false
  },
   {
    id:6,
    flipped:false,
    value:"C",
    matched: false
  },
   {
    id:7,
    flipped:false,
    value:"A",
    matched: false
  },
   {
    id:8,
    flipped:false,
    value:"B",
    matched: false
  },
 {
    id:9,
    flipped:false,
    value:"DD",
    matched: false
  },
   {
    id:10,
    flipped:false,
    value:"CC",
    matched: false
  },
   {
    id:11,
    flipped:false,
    value:"AA",
    matched: false
  },
   {
    id:12,
    flipped:false,
    value:"BB",
    matched: false
  },
   {
    id:13,
    flipped:false,
    value:"DD",
    matched: false
  },
   {
    id:14,
    flipped:false,
    value:"CC",
    matched: false
  },
   {
    id:15,
    flipped:false,
    value:"AA",
    matched: false
  },
   {
    id:16,
    flipped:false,
    value:"BB",
    matched: false
  },
 ]

 const[cards,setCard]=useState(cardsData);




  return (
    <>
      <h1 className='text-2xl bg-red-300'>Board</h1>
      <Board cardatas={cards} setCards={setCard} />
    </>
  )
}

export default App
