import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "../Button";
import { MoveRight, Heart } from "lucide-react";

const Card = ({ text }) => {
    const [isFlipped, setIsFlipped] = useState(false);

    return (
        <div
            className="relative w-40 h-48 cursor-pointer [perspective:800px]"
            onClick={() => setIsFlipped((prev) => !prev)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setIsFlipped((prev) => !prev);
                }
            }}
        >
            <motion.div
                className="w-full h-full relative [transform-style:preserve-3d]"
                initial={false}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 25 }}
            >
                {/* Front: heart */}
                <div
                    className="absolute inset-0 bg-white shadow-xl flex flex-col justify-center items-center border-2 border-rose-100 rounded-sm [backface-visibility:hidden] [transform:rotateY(0deg)]"
                >
                    <Heart className="w-12 h-12 text-rose-400 fill-rose-200" />
                </div>
                {/* Back: compliment text */}
                <div
                    className="absolute inset-0 bg-white p-4 shadow-xl flex flex-col justify-center text-center border-2 border-rose-100 rounded-sm overflow-hidden [backface-visibility:hidden] [transform:rotateY(180deg)]"
                >
                    <div className="h-36 overflow-auto flex items-start">
                        <p className="text-sm text-gray-700 font-medium leading-relaxed my-auto">{text}</p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default function ComplimentsScreen({ onNext }) {
    return (
        <motion.div
            className="flex flex-col items-center justify-center w-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
        >
            <h2 className="text-4xl md:text-5xl text-balance font-dancing font-semibold text-rose-500/85 mb-2 z-10 text-center">
                My favorite things about you
            </h2>
            <p className="text-rose-400/70 text-sm font-medium tracking-wide mb-10 z-10">
                Tap each card to reveal a surprise
            </p>

            <div className="relative w-full max-w-md h-96 flex items-center justify-center">
                <div className="absolute top-0 max-[366px]:left-0 left-3 md:left-14 z-10 -rotate-6">
                    <Card
                        text="Being around you makes even ordinary days feel special. ❤️"
                    />
                </div>
                <div className="absolute top-3 md:top-4 max-[366px]:right-0 right-4 md:right-14 z-20 rotate-12">
                    <Card
                        text="I love how your eyes light up when you talk about things you love. 🩷"
                    />
                </div>
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 -rotate-2">
                    <Card
                        text="Your laugh is literally my favorite sound in the entire universe. Never stop. 💜"
                    />
                </div>
            </div>

            <Button
                onClick={onNext}
                className="mt-8"
            >
                One more surprise <MoveRight size={18} className="mt-0.5" />
            </Button>
        </motion.div>
    );
};