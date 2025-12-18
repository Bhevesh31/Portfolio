import React, { useState } from 'react'
import 'remixicon/fonts/remixicon.css'

const Navbar = ({goToFnc, aboutRef, skillsRef, projectRef, contactRef, theme, setTheme}) => {

  

  const toggleTheme = () => {
  const newTheme = (document.documentElement.dataset.theme === "dark"? "light" : "dark");

  document.documentElement.dataset.theme = newTheme;
  setTheme(newTheme)
};

  return (
    <div className='h-20 w-full px-7  bg-navbar text-text border-4 border-border mt-7 shadow-[6px_6px_0_var(--color-border)] flex items-center justify-between'>
      <div className='cta-border px-4.25 py-3.25 text-xl font-bold '>
        <h1>BS</h1>
      </div>
      <div className='flex items-center text-lg gap-6 font-semibold'>
        <a onClick={(e)=>{
          e.preventDefault();
                   
          }} className='hover:scale-105 duration-200' href="#">Home</a>

        <a onClick={(e)=>{
         e.preventDefault(); 
         goToFnc(aboutRef);
         }}  className='hover:scale-105 duration-200' href="">About</a>

        <a onClick={(e)=>{
          goToFnc(skillsRef);
          e.preventDefault();
          }}  className='hover:scale-105 duration-200' href="">Skills</a>

        <a onClick={(e)=>{
          goToFnc(projectRef);
          e.preventDefault();
          }}  className='hover:scale-105 duration-200' href="">Projects</a>

        <a onClick={(e)=>{
          goToFnc(contactRef);
          e.preventDefault();
          }}  className='cta-border px-4 py-2 ' href="">Get in touch!</a>
        <button onClick={toggleTheme} className='cta-border px-4 py-1.75 transition-all ml-1 duration-200 '><span className='text-xl'><i className={`${theme === "dark"? "ri-sun-fill" : "ri-moon-fill"}`}></i></span></button>
      </div>
    </div>
  )
}

export default Navbar
