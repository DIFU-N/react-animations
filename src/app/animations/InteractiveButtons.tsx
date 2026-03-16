"use client";
import React, { ButtonHTMLAttributes } from "react";
import { motion } from "motion/react";

type InteractiveButtonsProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  stiffness?: number
  damping?: number
}

const InteractiveButtons = ({
  children,
  stiffness,
  damping,
  ...props
}: InteractiveButtonsProps) => {
  return (
    <div>
      <motion.button
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.9, y: 1 }}
        transition={{type: "spring", stiffness: 300, damping: 15}}
        className="border-2 border-black p-2 rounded-lg cursor-pointer"
      >
        Get Started
      </motion.button>
    </div>
  );
};

export default InteractiveButtons;
