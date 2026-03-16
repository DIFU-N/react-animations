"use client";
import React from 'react'
import {motion} from 'motion/react'

export const LiveBadge = () => {
  return (
    <motion.div className='w-screen h-screen bg-black flex items-center justify-center'>
        <motion.span
            animate={{
                scale: [1, 1.15, 1], // increases the size by 1.15 and then goes back to normal: 1
                boxShadow: [
                    "0 0 0px rgba(198, 28, 255, 0.4)",
                    "0 0 8px rgba(200, 0, 255, 0.7)",
                    "0 0 0px rgba(153, 0, 255, 0.4)",
                ]
            }}
            transition={{
                duration: 1.2,
                repeat: Infinity,
                repeatType: "reverse",
                // repeatDelay: 1,
            }}
            className='rounded-xl px-3 py-2 text-sm text-white border-2 bg-purple-500'
        >
            LIVE
        </motion.span>
    </motion.div>
  )
}
