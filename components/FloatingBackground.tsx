"use client";

import { motion } from "framer-motion";

type BlobProps = {
  size: number; // in px
  color: string; // gradient color
  top: string;
  left: string;
  duration?: number;
};

const Blob = ({ size, color, top, left, duration = 20 }: BlobProps) => (
  <motion.div
    animate={{
      x: ["0%", "20%", "0%", "-20%", "0%"],
      y: ["0%", "20%", "0%", "-20%", "0%"],
    }}
    transition={{
      duration,
      repeat: Infinity,
      repeatType: "mirror",
      ease: "easeInOut",
    }}
    className={`absolute rounded-full blur-3xl opacity-50`}
    style={{
      width: size,
      height: size,
      background: color,
      top,
      left,
      zIndex: -1,
    }}
  />
);

export const FloatingBackground = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Light Mode Blobs */}
      <Blob size={300} color="radial-gradient(circle, #facc15, #fcd34d)" top="10%" left="20%" duration={25} />
      <Blob size={400} color="radial-gradient(circle, #fbbf24, #f59e0b)" top="50%" left="70%" duration={35} />
      
      {/* Dark Mode Blobs */}
      <Blob size={350} color="radial-gradient(circle, #facc15, #b45309)" top="30%" left="40%" duration={30} />
      <Blob size={250} color="radial-gradient(circle, #fcd34d, #b45309)" top="70%" left="10%" duration={40} />

      {/* Animated Background Gradient */}
      <motion.div
        animate={{ backgroundPosition: ["0% 0%", "50% 50%", "100% 0%"] }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 w-full h-full z-[-2] bg-gradient-to-r from-amber-100 via-yellow-100 to-amber-200 dark:from-yellow-900 dark:via-yellow-800 dark:to-yellow-900 opacity-20"
      />
    </div>
  );
};
