import react from "react"
import LeftHero from "./LeftHero"
import RightHero from "./RightHero"

function Hero(){

    return (
      <div className="hero h-[calc(100vh-70px)] flex justify-between py-10 px-20 gap-20">

        <LeftHero />
        <RightHero/>


      </div>      
    )

}

export default Hero