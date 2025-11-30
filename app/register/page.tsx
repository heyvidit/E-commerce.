"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/app/context/AuthContext";

export default function RegisterPage() {
  const { theme, systemTheme } = useTheme();
  const currentTheme = theme === "system" ? systemTheme : theme;
  const isDark = currentTheme === "dark";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string>("");

  const { register, login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    try {
      // 1️⃣ Register the user
      const result = await register({ email, password });
      if (result.success) {
        // 2️⃣ Auto-login after registration
        const loginResult = await login({ email, password, role: "user" });
        if (loginResult.success) {
          router.push("/"); // Redirect to home
        } else {
          setError("Registered but login failed. Please try logging in.");
        }
      } else {
        setError(result.message || "Registration failed");
      }
    } catch (err) {
      console.error(err);
      setError("Registration failed. Please try again.");
    }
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
          Create an Account ✨
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">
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
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <Input
              type="password"
              placeholder="••••••••"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <Button
            type="submit"
            className={cn(
              "w-full mt-4 transition-transform hover:scale-105",
              isDark
                ? "bg-yellow-400 text-black hover:bg-yellow-500"
                : "bg-amber-500 text-white hover:bg-amber-600"
            )}
          >
            Register
          </Button>
        </form>

        <p className="text-sm text-center mt-6">
          Already have an account?{" "}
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
