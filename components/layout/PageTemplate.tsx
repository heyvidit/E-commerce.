"use client";

import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

export default function PageTemplate({ title, children }: { title: string; children: React.ReactNode }) {
  const { theme, systemTheme } = useTheme();
  const currentTheme = theme === "system" ? systemTheme : theme;
  const isDark = currentTheme === "dark";

  return (
    <main
      className={cn(
        "min-h-screen px-6 py-20 transition-colors duration-300",
        isDark ? "bg-neutral-950 text-gray-200" : "bg-white text-gray-900"
      )}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto text-center"
      >
        <h1
          className={cn(
            "text-4xl font-bold mb-8",
            isDark ? "text-yellow-400" : "text-amber-600"
          )}
        >
          {title}
        </h1>
        <div className="text-lg leading-relaxed text-muted-foreground">{children}</div>
      </motion.div>
    </main>
  );
}
