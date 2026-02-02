"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart } from "lucide-react";

const MESSAGES = [
  "Scanning...",
  "Checking smile...",
  "Measuring cuteness...",
  "Detecting sweetness...",
];

const STEP_DURATION_MS = 2000;

export default function CheckingSmileScreen({ onNext }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (step < MESSAGES.length - 1) {
      const t = setTimeout(() => setStep((s) => s + 1), STEP_DURATION_MS);
      return () => clearTimeout(t);
    }
    const t = setTimeout(onNext, STEP_DURATION_MS);
    return () => clearTimeout(t);
  }, [step, onNext]);

  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-[75vh]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <div className="relative w-56 h-56 md:w-64 md:h-64 flex items-center justify-center">
        <motion.div
          className="absolute inset-0 rounded-full border-4 border-rose-200"
          style={{ borderTopColor: "transparent" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute inset-0 rounded-full border-[5px] border-rose-300/60"
          style={{
            borderRightColor: "transparent",
            borderBottomColor: "transparent",
          }}
          animate={{ rotate: -360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        />
        <div className="relative w-28 h-28 md:w-32 md:h-32 bg-white rounded-full shadow-2xl flex items-center justify-center border-2 border-rose-100">
          <Heart className="w-14 h-14 md:w-16 md:h-16 text-rose-400 fill-rose-400" />
        </div>
      </div>
      <div className="mt-10 min-h-[3rem] flex items-center justify-center px-4">
        <AnimatePresence mode="wait">
          <motion.p
            key={step}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.25 }}
            className="text-gray-800 font-bold text-2xl md:text-3xl text-center"
          >
            {MESSAGES[step]}
          </motion.p>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
