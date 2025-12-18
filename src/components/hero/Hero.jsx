import React from 'react'
import HeroText from './HeroText'
import HeroImage from './HeroImage'

const Hero = ({ref}) => {
  return (
    <section ref={ref} className='w-full my-13 grid grid-cols-[1fr_1fr] text-text transition-colors duration-300'>
        <HeroText/>
        <HeroImage/>
    </section>
  )
}

export default Hero
