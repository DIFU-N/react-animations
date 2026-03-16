"use client";
import React, { useState } from "react";
import { motion } from "motion/react";

export const CollapsibleList = () => {
  const [expanded, setExpanded] = useState<any>(null);
  const items = [1, 2, 3];
  return (
    <div className="flex flex-col gap-2">
      {items.map((id) => (
        <motion.div
          key={id}
          layout // adds own animation to div
          onClick={() =>
            setExpanded((prev: number) => (prev === id ? null : id))
          }
          className="p-3 bg-white rounded-xl border-2 text-sm cursor-pointer text-center"
        >
          <h3>Item {id}</h3>
          {expanded === id && (
            <motion.p className="text-xs" layout>
              This section expands and contracts with a layout
            </motion.p>
          )}
        </motion.div>
      ))}
    </div>
  );
};
