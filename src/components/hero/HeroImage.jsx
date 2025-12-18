import React from 'react'
import heroImg from "./hero-img.png"
import Floating1 from './Floating1'
import Floating2 from './Floating2'

const HeroImage = () => {
  return (
    <div className='flex items-center pt-2 justify-center'>
        <div className='h-100 w-100 ml-5  relative '>
            <img className='w-full relative z-20  h-full will-change-transform backface-hidden object-fit border-6 border-border  shadow-[6px_6px_0_var(--color-border)] -rotate-4 origin-top-right hover:rotate-0 transition-transform duration-200 ease-out ' src={heroImg}alt="" />
            <img className='h-8 w-8 absolute top-1.5 right-1.5 z-30' src="https://www.pngmart.com/files/23/Pin-Emoji-PNG-Photo.png" alt="" />
            <Floating1/>
            <Floating2/>
        </div>
        
      
    </div>
  )
}

export default HeroImage
