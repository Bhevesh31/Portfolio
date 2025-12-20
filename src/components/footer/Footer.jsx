import React from 'react'

const Footer = () => {


  const goToHome=()=>{
    window.scrollTo({
      top:0,
      left:0,
      behavior:"smooth"
    })
  }

  return (
    <div className='w-full border-t-2 border-border mt-10 flex flex-col items-center gap-4 pb-5'>
        <div className='w-full lg:w-[90%] border-b-2 border-border  text-text px-2 py-0 lg:p-3 flex items-center justify-between'>
          <h1 className='text-lg lg:text-xl font-semibold'>BHEVESH SAHU</h1>
          <button onClick={goToHome} className='cta-border text-sm md:text-base py-1.5 px-2 my-3 lg:py-3 lg:px-6 lg:my-1.5 font-semibold'>GO TO HOME</button>
        </div>
        <div className='w-[90%] flex justify-center items-center'>
          <span className='text-[15px] text-neutral-600'>@2025 Bhevesh sahu</span>
        </div>
      
    </div>
  )
}

export default Footer
