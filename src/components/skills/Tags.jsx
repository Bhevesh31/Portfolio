
import React, { useRef } from 'react'
import 'remixicon/fonts/remixicon.css'

const Tags = ({tagData, colorName}) => {
    

    const logoRef = useRef();

    const incLogo=()=>{
        logoRef.current.style.scale = 1.3;
       
    }

    const dcrLogo=()=>{
        logoRef.current.style.scale = 1;
        
    }

  return (
    <div onMouseEnter={(e)=>{
        (e.currentTarget.style.backgroundColor=colorName);
        incLogo();
    }}
        onMouseLeave={(e)=>{
            (e.currentTarget.style.backgroundColor='transparent');
            dcrLogo();
        }}
     className={`border-3 text-text inline-flex items-center gap-1.5 border-border py-1.5 px-3 md:py-1.75 md:px-4 cursor-pointer shadow-[3px_3px_0_var(--color-border)] hover:shadow-[0px_0px_0_var(--color-border)] hover:translate-0.75 transition-all duration-200`}>
        <span ref={logoRef} className='text-[20px] transition-all duration-200'><i className={`${tagData.logo}`}></i></span>
        <span className=' font-semibold'>{tagData.tagName}</span>
    </div>
  )
}

export default Tags
