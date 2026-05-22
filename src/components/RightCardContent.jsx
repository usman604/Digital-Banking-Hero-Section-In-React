import react from 'react'
import {RiArrowRightLine} from "@remixicon/react"

function RightCardContent({color, tag}){
    console.log(color);
    

    return (
        <div className="right-card-content h-full w-full absolute top-0 left-0 p-8 flex flex-col justify-between">
            <h2 className="bg-white text-1xl font-bold w-fit py-1 px-3 rounded-full">1</h2>
            <div>
                <p className="text-white">Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto libero totam commodi quia velit voluptatibus, nobis sequi perferendis harum eveniet.</p>

                <div className="card-buttons flex justify-between items-center mt-5">
                    <button
                    style={{ backgroundColor: color }}
                    className="text-white text-md py-1 px-5 rounded-full cursor-pointer"
                    >
                    {tag}
                    </button>

                    <RiArrowRightLine
                    style={{ backgroundColor: color }}
                    className="text-white w-10 h-10 p-2 rounded-full cursor-pointer"
                    size={64}
                    />
                </div>
            </div>
        </div>
    )

}

export default RightCardContent