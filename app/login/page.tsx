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

export default function LoginPage() {
  const { theme, systemTheme } = useTheme();
  const currentTheme = theme === "system" ? systemTheme : theme;
  const isDark = currentTheme === "dark";

  const [role, setRole] = useState<"user" | "admin">("user");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string>("");

  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(""); // Reset error
    try {
      const result = await login({ email, password, role });
      if (result.success) {
        router.push("/"); // Redirect to home
      } else {
        setError(result.message || "Login failed");
      }
    } catch (err) {
      console.error(err);
      setError("Login failed. Please try again.");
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
          {role === "admin" ? "Admin Login" : "Welcome Back"} 👋
        </h1>

        {/* Role Toggle */}
        <div className="flex justify-center gap-4 mb-6">
          <Button
            variant={role === "user" ? "default" : "outline"}
            size="sm"
            onClick={() => setRole("user")}
            className={cn(
              isDark
                ? role === "user"
                  ? "bg-yellow-400 text-black"
                  : "border-yellow-400 text-yellow-400"
                : role === "user"
                ? "bg-amber-500 text-white"
                : "border-amber-500 text-amber-500"
            )}
          >
            User
          </Button>

          <Button
            variant={role === "admin" ? "default" : "outline"}
            size="sm"
            onClick={() => setRole("admin")}
            className={cn(
              isDark
                ? role === "admin"
                  ? "bg-yellow-400 text-black"
                  : "border-yellow-400 text-yellow-400"
                : role === "admin"
                ? "bg-amber-500 text-white"
                : "border-amber-500 text-amber-500"
            )}
          >
            Admin
          </Button>
        </div>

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

          {/* Inline error message */}
          {error && <p className="text-red-500 text-sm">{error}</p>}

          <div className="flex justify-between items-center text-sm">
            <Link
              href="/forgot-password"
              className={cn(
                "hover:underline",
                isDark ? "text-yellow-400" : "text-amber-600"
              )}
            >
              Forgot password?
            </Link>
          </div>

          <Button
            type="submit"
            className={cn(
              "w-full mt-4 transition-transform hover:scale-105",
              isDark
                ? "bg-yellow-400 text-black hover:bg-yellow-500"
                : "bg-amber-500 text-white hover:bg-amber-600"
            )}
          >
            Sign In
          </Button>
        </form>

        {role === "user" && (
          <p className="text-sm text-center mt-6">
            Don’t have an account?{" "}
            <Link
              href="/register"
              className={cn(
                "font-medium hover:underline",
                isDark ? "text-yellow-400" : "text-amber-600"
              )}
            >
              Register
            </Link>
          </p>
        )}
      </motion.div>
    </main>
  );
}
