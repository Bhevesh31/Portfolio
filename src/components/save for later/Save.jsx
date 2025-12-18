import React from 'react'
import 'remixicon/fonts/remixicon.css'
import Tags from './Tags'



const Skills = () => {
  return (
    <div className='w-full mt-14'>
      <div className='text-[32px] font-semibold w-fit px-4 py-2  border-3 border-border shadow-[6px_6px_0_var(--color-border)] bg-title'>
        <h1>SKILLS</h1>
      </div>
      <div className='grid grid-cols-[1fr_1fr_1fr] gap-8 mt-7'>

        {/* first box */}
        <div className=' bg-amber-200 p-8 border-4 border-border shadow-[6px_6px_0_var(--color-border)] hover:shadow-[0px_0px_0_var(--color-border)] transition-all duration-300 ease-out'>
            <div className='flex items-center border-b-4 border-b-border pb-2 mb-6'>
              <span className='text-5xl text-blue-400'><i class="ri-reactjs-fill"></i></span>
              <p className='text-2xl font-bold ml-2'>FRONTEND</p>
            </div>
            <div className='flex flex-wrap gap-3.25'>
              <Tags tagName={"React.js"} colorName={"#f2c94c"} tagLogo={<i class="ri-reactjs-fill"></i>}/>
              <Tags tagName={"Redux"} colorName={"#f2c94c"} tagLogo={<i class="ri-database-2-fill"></i>}/>
              <Tags tagName={"Tailwind-css"} colorName={"#f2c94c"} tagLogo={<i class="ri-tailwind-css-fill"></i>}/>
              <Tags tagName={"Framer-motion"} colorName={"#f2c94c"} tagLogo={<i class="ri-magic-fill"></i>}/>
            </div> 
        </div>


        {/* Second box */}
        <div className=' bg-amber-200 p-8 border-4 border-border shadow-[6px_6px_0_var(--color-border)] hover:shadow-[0px_0px_0_var(--color-border)] transition-all duration-300 ease-out'>
            <div className='flex items-center border-b-4 border-b-border pb-2 mb-6'>
              <span className='text-5xl font-extrabold text-fuchsia-500'><i class="ri-code-view"></i></span>
              <p className='text-2xl font-bold ml-2'>LANGUAGES</p>
            </div>
            <div className='flex flex-wrap gap-3.25'>
              <Tags tagName={"JavaScript"} colorName={"#e12efb"} tagLogo={<i class="ri-javascript-fill"></i>}/>
              <Tags tagName={"HTML"} colorName={"#e12efb"} tagLogo={<i class="ri-html5-fill"></i>}/>
              <Tags tagName={"CSS"} colorName={"#e12efb"} tagLogo={<i class="ri-css3-fill"></i>}/>
              <Tags tagName={"C/C++"} colorName={"#e12efb"} tagLogo={<i class="ri-cpu-line"></i>}/>
              <Tags tagName={"Python"} colorName={"#e12efb"} tagLogo={<i class="ri-terminal-box-line"></i>}/>
            </div> 
        </div>



        {/* Third box */}
        <div className=' bg-amber-200 p-8 border-4 border-border shadow-[6px_6px_0_var(--color-border)] hover:shadow-[0px_0px_0_var(--color-border)] transition-all duration-300 ease-out'>
            <div className='flex items-center border-b-4 border-b-border pb-2 mb-6'>
              <span className='text-5xl text-cyan-400 font-extrabold'><i class="ri-tools-fill"></i></span>
              <p className='text-2xl font-bold ml-2'>TOOLS & MORE</p>
            </div>
            <div className='flex flex-wrap gap-3.25'>
              <Tags tagName={"Git"} colorName={"#00FFFF"} tagLogo={<i class="ri-git-merge-line"></i>}/>
              <Tags tagName={"Github"} colorName={"#00FFFF"} tagLogo={<i class="ri-github-fill"></i>}/>
              <Tags tagName={"VSCode"} colorName={"#00FFFF"} tagLogo={<strong>{"</>"}</strong>}/>
              
            </div> 
        </div>
      </div>
    </div>
  )
}

export default Skills
