import React, { useRef } from 'react'
import 'remixicon/fonts/remixicon.css'
import Tags from './Tags'

const SkillCard = ({tagData, colorName, titleName, titleLogo,fw}) => {

    const logoRef = useRef();
    
        const incLogo=()=>{
            logoRef.current.style.scale = 1.1;
            logoRef.current.style.transform = `rotate(-12deg)`;
           
        }
    
        const dcrLogo=()=>{
            logoRef.current.style.scale = 1;
            logoRef.current.style.transform = `rotate(0deg)`;
            
        }

    
  return (
    <div
        onMouseEnter={()=>{
        incLogo();
        }}
        onMouseLeave={()=>{
            
            dcrLogo();
        }}
        className='py-4 pl-4 pr-1 lg:p-8 border-4 border-border shadow-[8px_8px_0_var(--color-border)] hover:shadow-[0px_0px_0_var(--color-border)] transition-all duration-300 ease-out'>
            <div className='flex items-center border-b-4 border-b-border pb-2 mb-6'>
              <span ref={logoRef} style={{color:colorName, fontWeight:fw}} className='text-4xl lg:text-6xl transition-all duration-300'><i className={`${titleLogo}`}></i></span>
              <p className='text-2xl text-text font-bold ml-2'>{titleName}</p>
            </div>
            <div className='flex flex-wrap ml-2 lg:ml-0 gap-3.25'>
              {
                tagData.map((elem, idx)=>{
                    
                    return <Tags key={idx} tagData={elem} colorName= {colorName} />
                })
              }
            </div> 
        </div>
  )
}

export default SkillCard
