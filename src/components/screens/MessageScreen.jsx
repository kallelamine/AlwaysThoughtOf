import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "../Button";

const MESSAGE = "I’m bad at saying serious things, but yeah… you matter to me. I wanted to make something a little different for you, just to remind you how much you mean to me. Thank you for being my person. Thank you for the laughs, the patience, and for sharing your world with me. You are genuinely wonderful, and I hope this little surprise made you smile today. 🍯 ❤️ YOU’RE SO SPECIAL TO ME.🩷🥹";

export default function MessageScreen({ onNext }) {
    const [isOpen, setIsOpen] = useState(false);
    const [typedLength, setTypedLength] = useState(0);

    useEffect(() => {
        if (!isOpen) return;
        setTypedLength(0);
    }, [isOpen]);

    useEffect(() => {
        if (!isOpen || typedLength >= MESSAGE.length) return;
        const t = setTimeout(() => setTypedLength((n) => n + 1), 35);
        return () => clearTimeout(t);
    }, [isOpen, typedLength]);

    return (
        <motion.div
            className="flex flex-col items-center justify-center p-6"
        >
            {!isOpen ? (
                <motion.button
                    onClick={() => setIsOpen(true)}
                    className="group relative cursor-pointer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    layoutId="envelope"
                >
                    <div className="w-72 h-48 bg-rose-200 rounded-lg shadow-xl flex items-center justify-center relative overflow-hidden">
                        <div className="absolute inset-0 border-t-100 border-r-144 border-l-144 border-t-rose-300/50 border-r-transparent border-l-transparent" />
                        <div className="absolute bottom-0 w-full h-1/2 bg-rose-300/30" />
                        <div className="bg-white/70 backdrop-blur-md  shadow-md rounded-full p-3 relative">
                            <Mail className="text-rose-500 w-10 h-10" />
                        </div>
                    </div>
                    <p className="mt-6 text-rose-500/70 text-sm font-medium text-center animate-pulse">Tap to read letter</p>
                </motion.button>
            ) : (
                <motion.div
                    className="w-full h-full max-w-lg bg-white/90 backdrop-blur-sm p-8 md:p-12 rounded-lg relative shadow-lg"
                    initial={{ scale: 0.8, opacity: 0, y: 50 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >

                    <h3 className="font-dancing text-3xl font-medium text-rose-500/85 mb-4">For you,</h3>

                    <div className="text-gray-900 leading-relaxed max-h-67 overflow-auto">
                        <p className="min-h-[4.5rem]">
                            {MESSAGE.slice(0, typedLength)}
                            {typedLength < MESSAGE.length && (
                                <span className="inline-block w-0.5 h-4 bg-gray-900 ml-0.5 align-middle animate-pulse" aria-hidden />
                            )}
                        </p>
                    </div>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 }}>
                        <Button onClick={onNext} className="mx-auto mt-8">
                            Something sweet
                        </Button>
                    </motion.div>
                </motion.div>
            )}
        </motion.div>
    );
};