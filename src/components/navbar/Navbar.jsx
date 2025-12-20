import React, { useState } from 'react'
import 'remixicon/fonts/remixicon.css'

const Navbar = ({goToFnc, aboutRef, skillsRef, projectRef, contactRef, theme, setTheme}) => {

  

  const toggleTheme = () => {
  const newTheme = (document.documentElement.dataset.theme === "dark"? "light" : "dark");

  document.documentElement.dataset.theme = newTheme;
  setTheme(newTheme)
};

  return (
    <div className=' h-auto w-full px-3.5 lg:px-7 py-2  bg-navbar text-text border-4 border-border mt-4 lg:mt-7 shadow-[6px_6px_0_var(--color-border)] flex items-center justify-between'>
      <div onClick={()=>window.location.reload()} className='cta-border px-1.5 py-1 text-lg md:px-2.75 md:py-2  lg:px-4.25 lg:py-3.25 lg:text-xl font-bold '>
        <h1>BS</h1>
      </div>
      <div className='flex  items-center text-lg lg:text-xl gap-6 font-semibold'>

        <div className='hidden md:flex lg:flex items-center gap-7'>
          <a onClick={(e)=>{
          e.preventDefault();
                   
          }} className='hover:scale-110 duration-200' href="#">Home</a>

        <a onClick={(e)=>{
         e.preventDefault(); 
         goToFnc(aboutRef);
         }}  className='hover:scale-110 duration-200' href="">About</a>

        <a onClick={(e)=>{
          goToFnc(skillsRef);
          e.preventDefault();
          }}  className='hover:scale-110 duration-200' href="">Skills</a>

        <a onClick={(e)=>{
          goToFnc(projectRef);
          e.preventDefault();
          }}  className='hover:scale-110 duration-200' href="">Projects</a>
        <a onClick={(e)=>{
          goToFnc(contactRef);
          e.preventDefault();
          }}  className='cta-border px-4 py-2 md:hidden lg:block' href="">Get in touch!</a>
        </div>
        
        <div className='flex items-center gap-7 '>
            
        <button onClick={toggleTheme} className='cta-border px-1.5 py-1 md:px-2.25 md:py-1.5 lg:px-4 lg:py-1.75 transition-all ml-1 duration-200 '><span className='text-xl'><i className={`${theme === "dark"? "ri-sun-fill" : "ri-moon-fill"}`}></i></span></button>
        </div>
        
      </div>
    </div>
  )
}

export default Navbar
