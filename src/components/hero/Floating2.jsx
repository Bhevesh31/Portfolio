import React from 'react'
import { motion } from 'motion/react'

const Floating2 = () => {
  return (
    <motion.div
        className="absolute bottom-6 hidden lg:flex  -left-13
                   w-20 h-20 text-5xl border-4 border-black bg-[#f2c94c] rounded-lg 
                    items-center justify-center
                   shadow-[6px_6px_0px_var(--color-border)] -rotate-12 z-10 "
        animate={{
          x: [0, -14, 0],
          // rotate: [-10, -5, -10],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        🚀
      </motion.div>
  )
}

export default Floating2
