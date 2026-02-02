"use client"

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import IntroScreen from "@/components/screens/IntroScreen";
import ComplimentsScreen from "@/components/screens/ComplimentsScreen";
import MessageScreen from "@/components/screens/MessageScreen";
import CheckingSmileScreen from "@/components/screens/CheckingSmileScreen";
import ReportScreen from "@/components/screens/ReportScreen";
import OutroScreen from "@/components/screens/OutroScreen";

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState(0)

  const screens = [
    <IntroScreen key="intro" onNext={() => setCurrentScreen(1)} />,
    <CheckingSmileScreen key="checking" onNext={() => setCurrentScreen(2)} />,
    <ReportScreen key="report" onNext={() => setCurrentScreen(3)} />,
    <ComplimentsScreen key="compliments" onNext={() => setCurrentScreen(4)} />,
    <MessageScreen key="message" onNext={() => setCurrentScreen(5)} />,
    <OutroScreen key="outro2" mainText="I really want good things for you" subText="Always, Always, Always.." buttonText="One more thing" onNext={() => setCurrentScreen(6)} />,
    <OutroScreen key="outro0" mainText="You mean a lot to me" subText="I just wanted you to know." buttonText="Just one more 💕" onNext={() => setCurrentScreen(7)} />,
    <OutroScreen key="outro1" mainText="You mean a lot to me" subText="More than you probably realize" />,
  ]
  return (
    <div className="min-h-screen flex items-center justify-center overflow-hidden" >

      <AnimatePresence mode="wait">
        <motion.div
          key={currentScreen}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="px-4 py-6 will-change-transform"
        >
          {screens[currentScreen]}
        </motion.div>
      </AnimatePresence>

      {/* Watermark */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: 1,
        }}
        className="fixed bottom-4 left-1/2 -translate-x-1/2 text-sm text-black/40 pointer-events-none z-50 font-light text-center whitespace-nowrap">
        🩷 From Amine Kallel To Oumayma Dridi 🩷
      </motion.div>
    </div >
  );
}
