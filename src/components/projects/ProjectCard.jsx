import { scale } from 'motion';
import React, { useRef } from 'react'
import 'remixicon/fonts/remixicon.css'


const ProjectCard = ({title, description, image, liveUrl, gitUrl, tech}) => {

    const liveBtnRef = useRef(null);
    const gitBtnRef = useRef(null);
    const imgRef = useRef(null);

    const onEnter =()=>{
        liveBtnRef.current.style.backgroundColor = "var(--color-cta)";
        imgRef.current.style.opacity = 1;
        imgRef.current.style.scale = 1.02;
    }

    const onLeave =()=>{
        liveBtnRef.current.style.backgroundColor = "transparent";
        imgRef.current.style.opacity = 0.8;
        imgRef.current.style.scale = 1;
    }


  return (
    <div onMouseEnter={()=>{if(window.innerWidth>1000)onEnter()}} onMouseLeave={()=>{if(window.innerWidth>1000) onLeave()}}
     className='border-2 border-border shadow-[4px_4px_0_var(--color-border)] flex flex-col gap-2 px-3.5 py-3.5 hover:shadow-[0_0_0_var(--color-border)]  transition-all duration-200'>
        <div className=''>
            <img ref={imgRef} className='h-44 w-full object-fill transition-all opacity-100 md:opacity-100 lg:opacity-80 duration-300 border-2 border-border' src={image} alt="" />
        </div>
        <div className='text-text flex flex-col gap-2 px-2'>
            <p className='text-2xl font-semibold'>{title}</p>
            <p>{description}</p>
            <div className='flex items-center gap-2'>
                {
                    tech.map((elem, idx)=>(
                        <span key={idx} className='text-2xl'><i className={elem}></i></span>
                    ))
                }

                
            </div>
        </div>
        <div className='flex justify-between items-start my-1 px-2'>

            <button onClick={()=>window.open(liveUrl,"_blank")} ref={liveBtnRef} className='bg-cta md:bg-cta lg:bg-transparent text-text px-3.5 py-2 text-[17px] cursor-pointer border-3 border-border shadow-[3px_3px_0_var(--color-border)] hover:shadow-[0px_0px_0_var(--color-border)] hover:translate-0.75 transition-all duration-200 rounded-md font-semibold flex items-center'><span className='mr-1 text-xl'><i className="ri-rocket-line"></i></span>LIVE</button>

            <button onClick={()=>window.open(gitUrl, "_blank")} ref={gitBtnRef} className='bg-transparent md:bg-transparent lg:bg-transparent  rounded-md text-text px-1.25 py-1 border-2 cursor-pointer border-border shadow-[1px_1px_0_var(--color-border)] hover:shadow-[0px_0px_0_var(--color-border)] hover:translate-0.75 lg:hover:bg-[#40916c] lg:hover:text-white transition-all duration-200 flex items-center'><span className='text-[17px] mr-1'><i className="ri-github-fill"></i></span>Github</button>
        </div>
    </div>
  )
}

export default ProjectCard
