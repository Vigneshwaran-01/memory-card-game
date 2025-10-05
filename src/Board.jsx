import { useState } from "react";
import Card from "./Card";

export default function Board({cardatas,setCards}) {

 const [fillpedcards,setfillpedcards]= useState([])

    const handleClick =(id)=>{
       let clickedCards = cardatas.find(card => card.id == id)    
        
        console.log(clickedCards,"clicke card");
        if(clickedCards.flipped || clickedCards.matched){
            return
        }

        setCards(prev =>
            prev.map(card => card.id == clickedCards.id ?{...card,flipped:true}:card)
        )

      setfillpedcards(prev =>{
        
        const newfilppedId =[...prev,id]

         if(newfilppedId.length ==2){
           let firstId =cardatas.find(card => card.id === newfilppedId[0])
           let second =cardatas.find(card => card.id === newfilppedId[1])
           console.log(firstId);
           console.log(second);
           
           

           if(firstId.value == second.value){
               setCards(prev =>
                prev.map(card =>
                    card.id ==firstId.id || card.id == second.id ? {...card ,matched:true} :card
                )
               )

           }
           else{
            setTimeout(()=>{
                 setCards(prev =>
                prev.map(card =>
                    card.id ==firstId || second ? {...card ,flipped:false} :card
                )
               )
            },1000)
           }
          

            return []
         }

       return newfilppedId

      })
    }

    
    
  return (
    <div>
        <div className="grid grid-cols-4 gap-5 bg-gray-600 p-5">
             {cardatas.map((card)=>(
                      <Card 
                       value={card.value}
                       key={card.id}
                       flipped={card.flipped} 
                       matched={card.matched} 
                       onclick={()=>handleClick(card.id)}
                       />
             )) }
        </div>
    </div>
    
  )
}
