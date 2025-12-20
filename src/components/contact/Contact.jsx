import React from 'react'
import 'remixicon/fonts/remixicon.css'


const Contact = ({ref}) => {
  return (
    <div ref={ref} className='w-full mt-15 text-text pb-4 lg:pb-14 md:pt-4'>
      <div className='text-[26px] lg:text-[32px] font-semibold w-fit px-3.25 py-1.5 lg:px-4 lg:py-2  border-3 border-border shadow-[6px_6px_0_var(--color-border)] bg-title '>
        <span>Get in touch</span>
      </div>
      <div className='flex w-full lg:w-full flex-col md:flex-row lg:flex-row items-center justify-center gap-12 md:gap-10 lg:gap-9 mt-18'>

        <div onClick={()=>window.open("https://www.linkedin.com/in/bhevesh-sahu","_blank")} className='bg-blue-300 min-h-40 cursor-pointer py-8 w-50 md:w-46 lg:w-57 flex flex-col items-center justify-center gap-4 border-3 border-border shadow-[6px_6px_0_var(--color-border)] transform transition-all duration-300 ease-out rotate-0 lg:-rotate-3 hover:-translate-y-4 hover:rotate-0 will-change-transform backface-hidden'>
          <span className='text-5xl '><i className="ri-linkedin-box-fill"></i></span>  
          <span className=''>LinkedIn</span>
        </div>

        <div  onClick={()=>window.open("https://github.com/Bhevesh31","_blank")}  className='bg-green-300 min-h-40 cursor-pointer py-8 w-50 md:w-46 lg:w-57 flex flex-col items-center justify-center gap-4 border-3 border-border shadow-[6px_6px_0_var(--color-border)] transform transition-all duration-300 ease-out rotate-0 lg:rotate-2 hover:-translate-y-4 hover:rotate-0 will-change-transform backface-hidden'>
          <span className='text-5xl '><i className="ri-github-fill"></i></span>  
          <span className=''>Github</span>
        </div>

        <div  onClick={()=>window.open("https://www.instagram.com/_bhev_esh_/","_blank")}  className='bg-pink-300 min-h-40 cursor-pointer py-8 w-50 md:w-46 lg:w-57 flex flex-col items-center justify-center gap-4 border-3 border-border shadow-[6px_6px_0_var(--color-border)] transform transition-all duration-300 ease-out rotate-0 lg:-rotate-3 hover:-translate-y-4 hover:rotate-0 will-change-transform backface-hidden'>
          <span className='text-5xl '><i className="ri-instagram-line"></i></span>  
          <span className=''>Instagram</span>
        </div>



        
      </div>
    </div>
  )
}

export default Contact
