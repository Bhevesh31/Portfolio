import React from 'react'

const About = ({ref}) => {
  return (
    <div ref={ref} className='w-full mb-5 text-text  flex flex-col md:pt-4 lg:pt-4 gap-10 lg:gap-15 px-1.5 md:px-3 lg:px-3'>
      <div className='text-[26px] lg:text-[32px] font-semibold w-fit px-3.25 py-1.5 lg:px-4 lg:py-2  border-3 border-border shadow-[6px_6px_0_var(--color-border)] bg-title'>
        <h1>ABOUT</h1>
        </div>
      <div className='text-lg leading-9.75 border-4 shadow-[6px_6px_0_var(--color-border)] px-3.5 py-4 lg:px-8 lg:py-8 '>
        <p>I&#x27;m a <span className='font-semibold bg-emerald-300 rounded px-2 py-1.5 '>Computer Science graduate</span>  with a strong interest in <span className='font-semibold bg-emerald-300 rounded px-2 py-1.5'>frontend development and UI design</span>. I enjoy building responsive, clean, and interactive web interfaces that focus on user experience. </p>
        <p className='my-1'>I primarily work with <span  className='font-semibold  bg-blue-300 rounded px-2 py-1.5'>HTML, CSS, JavaScript, React, and Tailwind CSS</span>  to create <span className='font-semibold bg-amber-300 rounded px-2 py-1.5'>modern web applications</span>. By building real-world projects, I continuously improve my <span className='font-semibold bg-amber-300 rounded px-2 py-1.5'>problem-solving skills</span> and understanding of <span className='font-semibold bg-blue-300 rounded px-2 py-1.5'>component-based architecture and responsive design</span> .</p>
        <p>I&#x27;m passionate about learning new technologies, experimenting with <span className='font-semibold bg-amber-300 rounded px-2 py-1.5'>animations</span> and <span className='font-semibold bg-amber-300 rounded px-2 py-1.5'>micro-interactions</span>, and refining UI details that make applications feel smooth and intuitive. My goal is to grow as a <span className='font-semibold bg-emerald-300 rounded px-2 py-1.5'>frontend developer</span> by creating impactful digital experiences and writing clean, maintainable code.</p>
      </div>
    </div>
  )
}

export default About
