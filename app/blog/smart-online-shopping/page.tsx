"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";

export default function SmartShopping() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="px-6 lg:px-32 py-20 bg-card min-h-screen transition-colors"
    >
      <h1
        className={cn(
          "text-4xl font-bold mb-6",
          isDark ? "text-yellow-400" : "text-amber-600"
        )}
      >
        Smart Online Shopping Tips 🛍️
      </h1>
      <p className="text-lg text-muted-foreground mb-8">
        Online shopping can be tricky — here’s how to save more, buy smarter,
        and stay safe.
      </p>

      <ul className="list-disc pl-6 space-y-3 text-muted-foreground">
        <li>🔍 Compare prices using tools like Google Shopping or PriceGrabber.</li>
        <li>🛒 Always check product reviews and ratings before purchase.</li>
        <li>💳 Use secure payment methods like PayPal or UPI.</li>
        <li>🎁 Track flash sales and apply coupon extensions like Honey.</li>
        <li>🧾 Read return policies carefully — every site is different!</li>
      </ul>

      <p className="mt-8 text-muted-foreground">
        The smartest shoppers are informed ones. Follow these steps to enjoy
        deals without stress!
      </p>
    </motion.section>
  );
}
