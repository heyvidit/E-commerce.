"use client";

import React from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { Facebook, Instagram, Twitter, Github, Mail } from "lucide-react";

export default function Footer() {
  const { theme, systemTheme } = useTheme();
  const currentTheme = theme === "system" ? systemTheme : theme;
  const isDark = currentTheme === "dark";

  return (
    <footer
      className={cn(
        "w-full border-t transition-colors duration-500",
        isDark ? "border-yellow-500/20 bg-neutral-950 text-gray-300" : "border-amber-500/20 bg-amber-50 text-gray-800"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand Section */}
        <div>
          <h2
            className={cn(
              "text-2xl font-bold mb-4 flex items-center gap-2",
              isDark ? "text-yellow-400" : "text-amber-600"
            )}
          >
            🛍️ Shopify Lite
          </h2>
          <p className="text-sm leading-relaxed">
            Experience a seamless shopping journey with curated products,
            top brands, and unbeatable offers.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className={cn("text-lg font-semibold mb-3", isDark ? "text-yellow-400" : "text-amber-600")}>
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/" className="hover:underline hover:opacity-80">
                Home
              </Link>
            </li>
            <li>
              <Link href="/products" className="hover:underline hover:opacity-80">
                Products
              </Link>
            </li>
            <li>
              <Link href="/cart" className="hover:underline hover:opacity-80">
                Cart
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:underline hover:opacity-80">
                About Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Customer Support */}
        <div>
          <h3 className={cn("text-lg font-semibold mb-3", isDark ? "text-yellow-400" : "text-amber-600")}>
            Support
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/faq" className="hover:underline hover:opacity-80">
                FAQs
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:underline hover:opacity-80">
                Contact Us
              </Link>
            </li>
            <li>
              <Link href="/returns" className="hover:underline hover:opacity-80">
                Returns & Refunds
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:underline hover:opacity-80">
                Privacy Policy
              </Link>
            </li>
            <li>
  <Link href="/terms" className="hover:underline hover:opacity-80">
    Terms & Conditions
  </Link>
</li>

          </ul>
        </div>

        {/* Social & Contact */}
        <div>
          <h3 className={cn("text-lg font-semibold mb-3", isDark ? "text-yellow-400" : "text-amber-600")}>
            Connect with Us
          </h3>
          <div className="flex items-center gap-4 mb-4">
            <Link href="#" className="hover:scale-110 transition-transform">
              <Facebook className={cn(isDark ? "text-yellow-400" : "text-amber-600")} size={20} />
            </Link>
            <Link href="#" className="hover:scale-110 transition-transform">
              <Instagram className={cn(isDark ? "text-yellow-400" : "text-amber-600")} size={20} />
            </Link>
            <Link href="#" className="hover:scale-110 transition-transform">
              <Twitter className={cn(isDark ? "text-yellow-400" : "text-amber-600")} size={20} />
            </Link>
            <Link href="#" className="hover:scale-110 transition-transform">
              <Github className={cn(isDark ? "text-yellow-400" : "text-amber-600")} size={20} />
            </Link>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Mail size={16} className={cn(isDark ? "text-yellow-400" : "text-amber-600")} />
            <span>support@shopifylite.com</span>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div
        className={cn(
          "text-center py-4 text-xs border-t",
          isDark ? "border-yellow-500/10 bg-neutral-900" : "border-amber-500/10 bg-amber-100"
        )}
      >
        © {new Date().getFullYear()} Shopify Lite. All rights reserved.
      </div>
    </footer>
  );
}
