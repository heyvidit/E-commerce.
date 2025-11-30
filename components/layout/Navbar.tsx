"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { Sun, Moon, Menu, X, ShoppingCart } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { useAuth } from "@/app/context/AuthContext";
import { useCart } from "@/app/context/CartContext";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const { theme, setTheme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const currentTheme = theme === "system" ? systemTheme : theme;
  const isDark = currentTheme === "dark";

  const isActive = (path: string) => pathname === path;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchTerm.trim())}`);
      setSearchTerm("");
    }
  };

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await logout();
      router.push("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setIsLoggingOut(false);
    }
  };

  // User navigation links
  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Products" },
    { href: "/about", label: "About" },
    { href: "/blog", label: "Blog" },
  ];

  // Admin-specific links
  const adminLinks = [{ href: "/admin/dashboard", label: "Dashboard" }];

  return (
    <>
      {/* Desktop Navbar */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-background/90 border-b border-border shadow-md hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">
            
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <h1
                className={cn(
                  "text-2xl font-extrabold tracking-tight uppercase",
                  isDark ? "text-yellow-400" : "text-amber-600"
                )}
              >
                🛒 <span className="text-foreground">Shopify</span>
              </h1>
            </Link>

            {/* Search Bar */}
            <form onSubmit={handleSubmit} className="flex-1 max-w-lg relative">
              <input
                type="text"
                placeholder="Search for products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={cn(
                  "w-full rounded-full border px-4 py-2 pr-12 text-sm focus:outline-none focus:ring-2 transition-all",
                  isDark
                    ? "border-yellow-400 bg-neutral-800 text-yellow-300 focus:ring-yellow-500"
                    : "border-amber-400 bg-gray-100 text-amber-700 focus:ring-amber-500"
                )}
              />
              <button
                type="submit"
                className={cn(
                  "absolute right-1 top-1/2 -translate-y-1/2 rounded-full px-3 py-1 text-sm font-semibold",
                  isDark
                    ? "bg-yellow-400 text-black hover:bg-yellow-500"
                    : "bg-amber-500 text-white hover:bg-amber-600"
                )}
              >
                Search
              </button>
            </form>

            {/* Right Section */}
            <div className="flex items-center gap-4">

              {/* Cart */}
              <Link href="/cart" className="relative">
                <Button variant="ghost" size="icon">
                  <ShoppingCart size={20} className={isDark ? "text-yellow-400" : "text-amber-600"} />
                  {totalItems > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                      {totalItems}
                    </span>
                  )}
                </Button>
              </Link>

              {/* Navigation Links */}
              <NavigationMenu>
                <NavigationMenuList className="flex space-x-2">
                  {navLinks.map(({ href, label }) => (
                    <NavigationMenuItem key={href}>
                      <NavigationMenuLink
                        asChild
                        className={cn(
                          "relative px-3 py-2 text-sm font-medium rounded-md",
                          isActive(href)
                            ? "text-amber-600 dark:text-yellow-400 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-current"
                            : "text-muted-foreground hover:text-amber-600 dark:hover:text-yellow-400"
                        )}
                      >
                        <Link href={href}>{label}</Link>
                      </NavigationMenuLink>
                    </NavigationMenuItem>
                  ))}

                  {/* Admin Dashboard */}
                  {user?.role === "admin" &&
                    adminLinks.map(({ href, label }) => (
                      <NavigationMenuItem key={href}>
                        <NavigationMenuLink
                          asChild
                          className="relative px-3 py-2 text-sm font-medium text-red-500 hover:text-red-600"
                        >
                          <Link href={href}>{label}</Link>
                        </NavigationMenuLink>
                      </NavigationMenuItem>
                    ))}
                </NavigationMenuList>
              </NavigationMenu>

              {/* Auth Buttons */}
              <div className="flex items-center gap-2">
                {user ? (
                  <>
                    <span className={cn(isDark ? "text-yellow-400" : "text-amber-600")}>
                      {user.email} ({user.role})
                    </span>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={handleLogout}
                      disabled={isLoggingOut}
                      className={cn(
                        isDark
                          ? "border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black"
                          : "border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-white"
                      )}
                    >
                      {isLoggingOut ? "Logging out..." : "Logout"}
                    </Button>
                  </>
                ) : (
                  <>
                    <Link href="/login">
                      <Button
                        variant="outline"
                        size="sm"
                        className={cn(
                          isDark
                            ? "border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black"
                            : "border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-white"
                        )}
                      >
                        Login
                      </Button>
                    </Link>
                    <Link href="/register">
                      <Button
                        size="sm"
                        className={cn(
                          isDark
                            ? "bg-yellow-400 text-black hover:bg-yellow-500"
                            : "bg-amber-500 text-white hover:bg-amber-600"
                        )}
                      >
                        Register
                      </Button>
                    </Link>
                  </>
                )}
              </div>

              {/* Theme Toggle */}
              <Button
                variant="outline"
                size="icon"
                onClick={() => setTheme(isDark ? "light" : "dark")}
                className={cn(
                  isDark ? "border-yellow-400 hover:bg-yellow-400/20" : "border-amber-400 hover:bg-amber-100"
                )}
              >
                {isDark ? <Sun size={18} className="text-yellow-400" /> : <Moon size={18} className="text-amber-600" />}
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Top Bar */}
      <div className="flex items-center justify-between px-4 py-2 md:hidden bg-background dark:bg-neutral-900 sticky top-0 z-50 border-b border-border">
        
        {/* Mobile Menu */}
        <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>
          </SheetTrigger>

          <SheetContent side="left" className="w-72 p-6 bg-background dark:bg-neutral-900">
            <div className="flex flex-col space-y-6">
              {navLinks.map(({ href, label }) => (
                <SheetClose asChild key={href}>
                  <Link
                    href={href}
                    className={cn(
                      "text-lg font-semibold",
                      isActive(href)
                        ? "text-amber-600 dark:text-yellow-400"
                        : "text-muted-foreground hover:text-amber-600 dark:hover:text-yellow-400"
                    )}
                  >
                    {label}
                  </Link>
                </SheetClose>
              ))}

              {user?.role === "admin" &&
                adminLinks.map(({ href, label }) => (
                  <SheetClose asChild key={href}>
                    <Link
                      href={href}
                      className="text-lg font-semibold text-red-500 hover:text-red-600"
                    >
                      {label}
                    </Link>
                  </SheetClose>
                ))}
            </div>
          </SheetContent>
        </Sheet>

        {/* Mobile Search */}
        <form onSubmit={handleSubmit} className="flex-1 mx-2">
          <input
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={cn(
              "w-full rounded-full border px-3 py-1 text-sm focus:outline-none transition",
              isDark
                ? "border-yellow-400 bg-neutral-800 text-yellow-300"
                : "border-amber-400 bg-gray-100 text-amber-700"
            )}
          />
        </form>

        {/* Theme Toggle */}
        <Button variant="ghost" size="icon" onClick={() => setTheme(isDark ? "light" : "dark")}>
          {isDark ? <Sun size={18} className="text-yellow-400" /> : <Moon size={18} className="text-amber-600" />}
        </Button>
      </div>

      {/* Mobile Bottom Navbar */}
      <div className="fixed bottom-0 left-0 w-full bg-background dark:bg-neutral-900 border-t border-border flex justify-around items-center h-14 md:hidden z-50">
        <Link href="/" className="flex flex-col items-center text-sm text-muted-foreground hover:text-amber-600 dark:hover:text-yellow-400">
          🏠 <span className="text-xs">Home</span>
        </Link>

        <Link href="/products" className="flex flex-col items-center text-sm text-muted-foreground hover:text-amber-600 dark:hover:text-yellow-400">
          🛍️ <span className="text-xs">Products</span>
        </Link>

        <Link href="/cart" className="relative flex flex-col items-center text-sm text-muted-foreground hover:text-amber-600 dark:hover:text-yellow-400">
          🛒 <span className="text-xs">Cart</span>
          {totalItems > 0 && (
            <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
              {totalItems}
            </span>
          )}
        </Link>

        {user ? (
          <Button
            variant="ghost"
            size="icon"
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="text-sm text-muted-foreground hover:text-red-500"
          >
            👤
          </Button>
        ) : (
          <Link href="/login" className="flex flex-col items-center text-sm text-muted-foreground hover:text-amber-600 dark:hover:text-yellow-400">
            👤 <span className="text-xs">Login</span>
          </Link>
        )}
      </div>
    </>
  );
}
