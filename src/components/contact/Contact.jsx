import React from 'react'


const Contact = ({ref}) => {
  return (
    <div ref={ref} className='w-full mt-15 text-text'>
      <div className='text-[32px] font-semibold w-fit px-4 py-2  border-3 border-border shadow-[6px_6px_0_var(--color-border)] bg-title '>
        <span>Get in touch</span>
      </div>
      <div className='flex justify-center gap-9 mt-18'>

        <div onClick={()=>window.open("https://www.linkedin.com/in/bhevesh-sahu","_blank")} className='bg-blue-300 min-h-40 cursor-pointer py-8 w-57 flex flex-col items-center justify-center gap-4 border-3 border-border shadow-[6px_6px_0_var(--color-border)] transform transition-all duration-300 ease-out -rotate-3 hover:-translate-y-4 hover:rotate-0'>
          <span className='text-5xl '><i className="ri-linkedin-box-fill"></i></span>  
          <span className=''>LinkedIn</span>
        </div>

        <div  onClick={()=>window.open("https://github.com/Bhevesh31","_blank")}  className='bg-green-300 min-h-40 cursor-pointer py-8 w-57 flex flex-col items-center justify-center gap-4 border-3 border-border shadow-[6px_6px_0_var(--color-border)] transform transition-all duration-300 ease-out rotate-2 hover:-translate-y-4 hover:rotate-0'>
          <span className='text-5xl '><i className="ri-github-fill"></i></span>  
          <span className=''>Github</span>
        </div>

        <div  onClick={()=>window.open("https://www.instagram.com/_bhev_esh_/","_blank")}  className='bg-pink-300 min-h-40 cursor-pointer py-8 w-57 flex flex-col items-center justify-center gap-4 border-3 border-border shadow-[6px_6px_0_var(--color-border)] transform transition-all duration-300 ease-out -rotate-3 hover:-translate-y-4 hover:rotate-0'>
          <span className='text-5xl '><i className="ri-instagram-line"></i></span>  
          <span className=''>Instagram</span>
        </div>



        
      </div>
    </div>
  )
}

export default Contact
