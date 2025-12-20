import React from 'react'
import HeroText from './HeroText'
import HeroImage from './HeroImage'

const Hero = ({ref}) => {
  return (
    <section ref={ref} className='w-full my-13 grid grid-[1fr] md:grid-cols-[1fr_1fr] lg:grid-cols-[1fr_1fr] text-text transition-colors duration-300'>
        <HeroText/>
        <HeroImage/>
    </section>
  )
}

export default Hero
