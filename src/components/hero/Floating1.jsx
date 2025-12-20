import React from 'react'
import { motion } from 'motion/react'

const floatTransition = {
  duration: 4,
  repeat: Infinity,
  repeatType: "reverse",
  ease: "easeInOut",
};

const Floating1 = () => {
  return (
    <motion.div
    animate={{
        y: [0, -20, 0],
        rotate:[0, 5, 0]
        
        }}
    
    transition={floatTransition}
    className='bg-[#33e1c8] hidden lg:block rounded-lg  pt-0.5 pb-2.5 font-bold text-[42px] text-black border-5 border-black shadow-[6px_6px_0_var(--color-border)] absolute -top-4 -left-15 rotate-5 z-30'>
        <h1>{"</>"}</h1>
    </motion.div>
  )
}

export default Floating1
