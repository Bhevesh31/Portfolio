import React from 'react'
import 'remixicon/fonts/remixicon.css'

const HeroText = () => {
  return (
    <div className='flex flex-col gap-5 lg:gap-9 px-0 md:pl-4 md:pr-1.5 lg:pl-8 lg:pr-3 transition-colors duration-300'>
      <h2  className='text-xl lg:text-3xl text-[#33e1c8] font-bold'>Hi there! 👋</h2>
      <h1 className='text-[32px] lg:text-5xl font-extrabold '>I&apos;m Bhevesh Sahu</h1>
      <p className='text:lg md:text-lg lg:text-[19px] leading-8'>A passionate Frontend Developer who loves building clean, responsive, and interactive web interfaces. I focus on turning ideas into smooth user experiences using modern web technologies.</p>
      <div className='flex flex-col  items-center justify-center md:justify-start md:w-auto md:flex-row lg:justify-start lg:w-auto lg:flex-row gap-6 lg:gap-9 mt-3 lg:mt-6 font-semibold'>
        <button onClick={()=>window.open("https://drive.google.com/file/d/1GrhkEQWdgsxXH9_OFZCjMzHOmy7LRYjC/view?usp=sharing", "_blank")} className='cta-border w-[70%] md:w-auto lg:w-auto py-2.5 px-3 lg:py-4 lg:px-6'>Dwonload Resume</button>
        <button  onClick={()=>window.open("https://github.com/Bhevesh31","_blank")} className=' cta-border w-1/2 md:w-auto py-1.5 px-3.25 lg:py-2.5 lg:px-6 '><span className='text-2xl mr-1'><i className="ri-github-fill"></i></span>Github</button>
      </div>

    </div>
  )
}

export default HeroText
