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
    <div className='w-full border-t-2 mt-10 flex flex-col items-center gap-4 pb-5'>
        <div className='w-[90%] border-b-2 text-text py-3 px-3 flex items-center justify-between'>
          <h1 className='text-lg font-semibold'>BHEVESH SAHU</h1>
          <button onClick={goToHome} className='cta-border py-3 px-6 font-semibold'>GO TO HOME</button>
        </div>
        <div className='w-[90%] flex justify-center items-center'>
          <span className='text-[15px] text-neutral-600'>@2025 Bhevesh sahu</span>
        </div>
      
    </div>
  )
}

export default Footer
