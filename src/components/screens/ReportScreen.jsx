"use client";

import { motion } from "framer-motion";
import { DollarSign, Heart } from "lucide-react";
import { Button } from "../Button";
import { MoveRight } from "lucide-react";


export default function ReportScreen({ onNext }) {
  return (
    <motion.div
      className="flex flex-col items-center justify-center p-4 w-full max-w-lg mx-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="relative w-full min-h-[420px] bg-white rounded-2xl shadow-2xl p-8 md:p-10 border-2 border-rose-100 overflow-hidden">
        <Heart
          className="absolute right-4 top-1/2 -translate-y-1/2 w-48 h-48 text-rose-100/80 pointer-events-none"
          aria-hidden
        />
        <div className="relative">
          <div className="flex items-center gap-3 mb-2">
            <DollarSign className="w-7 h-7 text-rose-500" />
            <h2 className="font-bold text-black text-xl md:text-2xl tracking-wider uppercase">
              Official Report
            </h2>
          </div>
          <p className="text-gray-500 text-base mb-6">03 Feb 2026</p>

          <div className="border-t-2 border-dashed border-gray-300 pt-5 space-y-4 text-base md:text-lg">
            <div className="flex justify-between">
              <span className="text-gray-600">ITEM:</span>
              <span className="font-semibold text-gray-900">YOU</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">CUTENESS:</span>
              <span className="font-semibold text-gray-900">UNLIMITED</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">SWEETNESS:</span>
              <span className="font-semibold text-gray-900">OVERLOAD</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">VIBE:</span>
              <span className="font-semibold text-gray-900">PERFECT</span>
            </div>
          </div>

          <div className="border-t-2 border-dashed border-gray-300 mt-5 pt-5">
            <p className="text-right font-bold text-rose-500 text-xl md:text-2xl">
              TOTAL: 100% LOVELY
            </p>
          </div>

          <div className="flex gap-1.5 mt-4 justify-end" aria-hidden>
            {[...Array(12)].map((_, i) => (
              <div
                key={i}
                className="w-1 h-10 bg-gray-300 rounded-sm"
                style={{ height: `${14 + (i % 3) * 6}px` }}
              />
            ))}
          </div>
        </div>
      </div>

      <Button onClick={onNext} className="mt-8">
        Continue <MoveRight size={18} className="mt-0.5" />
      </Button>
    </motion.div>
  );
}
