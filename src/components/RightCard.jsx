import react from 'react'
import RightCardContent from './RightCardContent'

function RightCard({img, color, tag}){

    return(
        <div className="right-card shrink-0 h-full w-1/3 rounded-4xl relative overflow-hidden flex">
            <img className="absolute object-fill h-full w-full"  src={img} alt="" />

            <div className="absolute inset-0 bg-linear-to-t from-black/10 via-black/8 to-black/2 " />

            <RightCardContent color={color} tag = {tag}/>
    
        </div>
    )

}

export default RightCard