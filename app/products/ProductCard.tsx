"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/app/context/CartContext";
import toast from "react-hot-toast";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import Link from "next/link";

type Product = {
  _id: string;
  title: string;
  description?: string;
  price: number;
  brand?: string;
  category?: string;
  thumbnail: string;
  images?: string[];
  stock?: number;
  rating?: number;
};

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const handleAddToCart = () => {
    addToCart({
      _id: product._id,
      name: product.title,
      price: product.price,
      quantity: 1,
      thumbnail: product.thumbnail,
    });
    toast.success(`${product.title} added to cart! 🛒`, { duration: 4000 });
  };

  const hoverBackdrop = isDark
    ? "bg-yellow-400/30 backdrop-blur-sm text-black"
    : "bg-amber-500/30 backdrop-blur-sm text-white";

  return (
    <div
      className={cn(
        "group relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:scale-[1.02] transition-all duration-300 flex flex-col min-h-[480px]",
        isDark ? "bg-neutral-900 text-white" : "bg-white text-gray-900"
      )}
    >
      {/* Product Image with Hover Overlay */}
      <div className="relative overflow-hidden">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <Link
          href={`/products/${product._id}`}
          className={cn(
            "absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer"
          )}
        >
          <div className={cn("px-6 py-2 rounded-lg font-semibold text-lg", hoverBackdrop)}>
            View Details →
          </div>
        </Link>
        <span
          className={cn(
            "absolute top-3 right-3 text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-sm bg-opacity-90 whitespace-nowrap",
            isDark ? "bg-yellow-400 text-black" : "bg-amber-500 text-white"
          )}
        >
          {product.category}
        </span>
      </div>

      {/* Product Info */}
      <div className="p-5 flex flex-col justify-between flex-grow">
        <div>
          <h3
            className={cn(
              "text-lg font-semibold mb-2 transition-colors duration-300 group-hover:text-amber-500",
              isDark ? "text-white" : "text-gray-900"
            )}
          >
            {product.title}
          </h3>
          <p
            className={cn(
              "text-sm line-clamp-2 mb-4 transition-colors",
              isDark ? "text-gray-400" : "text-gray-600"
            )}
          >
            {product.description}
          </p>
        </div>

        <div className="flex justify-between items-center mt-auto">
          <div
            className={cn(
              "text-lg font-bold transition-colors",
              isDark ? "text-yellow-400" : "text-amber-600"
            )}
          >
            ₹{product.price.toLocaleString()}
          </div>
          <Button
            size="sm"
            className={cn(
              "transition-all duration-300 font-semibold",
              isDark ? "bg-yellow-400 text-black hover:bg-yellow-500" : "bg-amber-500 text-white hover:bg-amber-600"
            )}
            aria-label={`Add ${product.title} to cart`}
            onClick={handleAddToCart}
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
}
