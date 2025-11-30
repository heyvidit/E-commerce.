"use client";

import React from "react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import Link from "next/link";

export default function Sidebar() {
  const { theme, systemTheme } = useTheme();
  const currentTheme = theme === "system" ? systemTheme : theme;
  const isDark = currentTheme === "dark";

  return (
    <aside
      className={cn(
        "w-64 h-screen p-6 flex flex-col bg-white dark:bg-neutral-900 shadow-md transition-colors duration-300",
        isDark ? "border-r border-yellow-400/20" : "border-r border-amber-500/20"
      )}
    >
      <h2
        className={cn(
          "text-2xl font-bold mb-6 transition-colors duration-300",
          isDark ? "text-yellow-400" : "text-amber-600"
        )}
      >
        Menu
      </h2>
      <nav className="flex flex-col space-y-4">
        <Link
          href="/"
          className={cn(
            "text-lg font-medium hover:underline transition-colors duration-300",
            isDark ? "text-white hover:text-yellow-300" : "text-gray-900 hover:text-amber-500"
          )}
        >
          Home
        </Link>
        <Link
          href="#carousel"
          className={cn(
            "text-lg font-medium hover:underline transition-colors duration-300",
            isDark ? "text-white hover:text-yellow-300" : "text-gray-900 hover:text-amber-500"
          )}
        >
          Featured Products
        </Link>
        <Link
          href="#smartphones"
          className={cn(
            "text-lg font-medium hover:underline transition-colors duration-300",
            isDark ? "text-white hover:text-yellow-300" : "text-gray-900 hover:text-amber-500"
          )}
        >
          Smartphones
        </Link>
        <Link
          href="#beauty"
          className={cn(
            "text-lg font-medium hover:underline transition-colors duration-300",
            isDark ? "text-white hover:text-yellow-300" : "text-gray-900 hover:text-amber-500"
          )}
        >
          Beauty
        </Link>
      </nav>
    </aside>
  );
}
