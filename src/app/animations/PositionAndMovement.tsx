"use client";
import React from 'react'
import { motion } from "motion/react";

const PositionAndMovement = () => {
  return (
    <div>
      <motion.div 
        initial={{opacity: 0, y: -100}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 2, ease: "easeInOut"}}
      >
        <h1 className='text-9xl font-bold'>Hello World</h1>
      </motion.div>
    </div>
  )
}

export default PositionAndMovement
