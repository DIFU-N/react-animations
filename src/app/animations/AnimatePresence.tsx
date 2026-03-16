"use client";
import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export default function DismissibleAlert() {
  const [open, setOpen] = useState<boolean>(true);
  return (
    <div>
      <button
        onClick={() => setOpen((o) => !o)}
        className="border-2 p-4 text-sm rounded-xl"
      >
        Toggle Alert
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -10, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="py-5 px-10 bg-red-400 text-white border-2 rounded-xl text-sm"
          >
            This is an animated alert
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function StepSwitcher() {
  const [step, setStep] = useState(1);

  return (
    <div>
      <button
        onClick={() => setStep((s) => (s === 1 ? 2 : 1))}
        className="border-2 p-4 text-sm rounded-xl"
      >
        Toggle Step
      </button>

      <div>
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key={"step1"}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 1.3 }}
              className="p-10 bg-white border rounded-xl text-sm"
            >
              Step 1
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key={"step2"}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="p-10 bg-white border rounded-xl text-sm"
            >
              Step 2
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
