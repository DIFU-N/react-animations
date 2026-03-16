"use client";
import { motion } from "motion/react";

const DraggableCard = () => {
  return (
    <div className="flex">
      {/* user select: none => prevents accidental text selection */}
      <motion.div
        drag
        dragConstraints={{ top: -40, bottom: 40, left: -120, right: 120 }}
        dragElastic={0.2}
        className="border-2 p-4 text-sm rounded-xl cursor-grab select-none active:cursor-grabbing"
      >
        Drag me
      </motion.div>
    </div>
  );
};

export default DraggableCard;
