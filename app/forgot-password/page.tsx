"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useAuth } from "@/app/context/AuthContext";

export default function ForgotPasswordPage() {
  const { theme, systemTheme } = useTheme();
  const currentTheme = theme === "system" ? systemTheme : theme;
  const isDark = currentTheme === "dark";

  const [email, setEmail] = useState("");
  const [message, setMessage] = useState<string>("");
  const [error, setError] = useState<string>("");

  const { login } = useAuth();

  const handleReset = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setMessage("");

    // Simulated localStorage password reset
    if (typeof window === "undefined") return;

    const usersData = localStorage.getItem("users_db");
    const users = usersData ? JSON.parse(usersData) : [];

    const user = users.find((u: { email: string }) => u.email === email);
    if (!user) {
      setError("User not found with this email.");
      return;
    }

    // For simplicity, just display a "reset link sent" message
    setMessage("Password reset link sent! (Simulation only)");
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-background text-foreground px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className={cn(
          "w-full max-w-md rounded-2xl shadow-xl p-8",
          isDark ? "bg-neutral-900" : "bg-white"
        )}
      >
        <h1
          className={cn(
            "text-3xl font-bold mb-6 text-center",
            isDark ? "text-yellow-400" : "text-amber-600"
          )}
        >
          Forgot Password? 🔒
        </h1>

        <form onSubmit={handleReset} className="space-y-5">
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <Input
              type="email"
              placeholder="you@example.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}
          {message && <p className="text-green-500 text-sm">{message}</p>}

          <Button
            type="submit"
            className={cn(
              "w-full mt-4 transition-transform hover:scale-105",
              isDark
                ? "bg-yellow-400 text-black hover:bg-yellow-500"
                : "bg-amber-500 text-white hover:bg-amber-600"
            )}
          >
            Send Reset Link
          </Button>
        </form>

        <p className="text-sm text-center mt-6">
          Remembered your password?{" "}
          <Link
            href="/login"
            className={cn(
              "font-medium hover:underline",
              isDark ? "text-yellow-400" : "text-amber-600"
            )}
          >
            Login
          </Link>
        </p>
      </motion.div>
    </main>
  );
}
