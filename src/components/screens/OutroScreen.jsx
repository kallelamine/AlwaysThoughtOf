import { motion } from "framer-motion";
import { Button } from "../Button";
import { MoveRight } from "lucide-react";

function PastelRainbow() {
  const bands = [
    "#93c5fd",
    "#86efac",
    "#fde047",
    "#fdba74",
    "#f9a8d4",
  ];
  return (
    <svg
      viewBox="0 0 120 50"
      className="w-36 md:w-44 h-auto -mt-1"
      aria-hidden
    >
      {bands.map((stroke, i) => (
        <path
          key={i}
          d={`M ${10 + i * 4} 50 A ${50 - i * 4} ${50 - i * 4} 0 0 1 ${110 - i * 4} 50`}
          fill="none"
          stroke={stroke}
          strokeWidth="4"
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}

export default function OutroScreen({
  mainText = "You mean a lot to me",
  subText = "More than you probably realize",
  buttonText = "One last thing",
  onNext,
}) {
  return (
    <motion.div
      className="flex flex-col items-center justify-center p-6 text-center min-h-[70vh]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex flex-col items-center">
        <div className="relative">
          <img
            src="/gifs/happy.gif"
            alt=""
            className="w-36 md:w-44 h-auto object-contain"
          />
        </div>
        <PastelRainbow />
      </div>

      <h1 className="text-4xl md:text-5xl font-dancing text-rose-500/90 font-semibold mt-8 mb-2 max-w-md">
        {mainText}
      </h1>
      <p className="text-gray-500 text-lg md:text-xl">
        {subText}
      </p>

      {onNext && (
        <Button onClick={onNext} className="mt-8">
          {buttonText} <MoveRight size={18} className="mt-0.5" />
        </Button>
      )}
    </motion.div>
  );
}
