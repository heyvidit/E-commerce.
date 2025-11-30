// File: /components/AnimatedHero.tsx
"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = {
  title: string;
  subtitle: string;
  poppinsClass: string;
  interClass: string;
};

export default function AnimatedHero({ title, subtitle, poppinsClass, interClass }: Props) {
  return (
    <section className="py-20 text-center px-6">
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className={cn("text-5xl font-extrabold mb-4 text-amber-600 dark:text-yellow-400", poppinsClass)}
      >
        {title}
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className={cn("text-lg max-w-2xl mx-auto text-gray-700 dark:text-gray-300", interClass)}
      >
        {subtitle}
      </motion.p>
    </section>
  );
}
