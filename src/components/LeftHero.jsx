import react from 'react'
import {RiArrowRightUpLine} from '@remixicon/react'

function LeftHero(){

    return (
        <div className="left-container h-full w-[30%] flex flex-col justify-between">
          <div className="left-content-container">
            <h1 className='text-6xl font-bold mb-8'>Prospective customer segmentation</h1>
            <p className='text-gray-800'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint alias molestiae illo! Veritatis laboriosam iusto ducimus reiciendis, a dicta eveniet!</p>
          </div>

          <RiArrowRightUpLine size={100} />

        </div>
    )
}

export default LeftHero