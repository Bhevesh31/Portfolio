import React from 'react'
import 'remixicon/fonts/remixicon.css'

const HeroText = () => {
  return (
    <div className='flex flex-col gap-7.5 pl-8 pr-3 transition-colors duration-300'>
      <h2  className='text-2xl text-[#33e1c8] font-bold'>Hey there!</h2>
      <h1 className='text-5xl'>I&apos;m Bhevesh Sahu</h1>
      <p className='text-lg leading-8'>A passionate Frontend Developer who loves building clean, responsive, and interactive web interfaces. I focus on turning ideas into smooth user experiences using modern web technologies.</p>
      <div className='flex gap-8.5 mt-3 font-semibold'>
        <button className='cta-border py-3 px-6'>Dwonload Resume</button>
        <button  onClick={()=>window.open("https://github.com/Bhevesh31","_blank")} className=' cta-border py-2.75 px-6 '><span className='text-2xl mr-1'><i class="ri-github-fill"></i></span>Github</button>
      </div>

    </div>
  )
}

export default HeroText
