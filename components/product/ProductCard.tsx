"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ProductType } from "./types";
import { useCart } from "@/app/context/CartContext";
import toast from "react-hot-toast";

type ProductCardProps = {
  product: ProductType;
  isDark: boolean;
  onHoverRedirect?: boolean; // optional hover redirect
};

export const ProductCard: React.FC<ProductCardProps> = ({ product, isDark, onHoverRedirect }) => {
  const { addToCart } = useCart();

  const handleAddToCart = async () => {
    await addToCart({
      _id: product._id,
      name: product.title,
      price: product.price,
      quantity: 1,
      thumbnail: product.thumbnail,
    });
    toast.success(`${product.title} added to cart! 🛒`, { duration: 4000 });
  };

  return (
    <div
      className={cn(
        "group rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col",
        isDark ? "bg-neutral-900 hover:shadow-yellow-500/30" : "bg-white hover:shadow-amber-300/40"
      )}
      onClick={() => {
        if (onHoverRedirect) {
          window.open(`/product/${product._id}`, "_blank");
        }
      }}
    >
      <div className="relative overflow-hidden rounded-t-2xl h-48 sm:h-60 md:h-72">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <span
          className={cn(
            "absolute top-2 right-2 text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap max-w-[90%] truncate",
            isDark ? "bg-yellow-400 text-black" : "bg-amber-500 text-white"
          )}
        >
          {product.category}
        </span>
      </div>
      <div className="p-5 flex flex-col justify-between flex-grow">
        <div>
          <h3
            className={cn(
              "text-lg font-semibold mb-2 transition-all duration-300 group-hover:text-amber-500 dark:group-hover:text-yellow-400",
              isDark ? "text-white" : "text-gray-900"
            )}
          >
            {product.title}
          </h3>
          <p
            className={cn(
              "text-sm line-clamp-2 mb-3 transition-colors duration-300",
              isDark ? "text-gray-400 group-hover:text-yellow-300" : "text-gray-700 group-hover:text-amber-600"
            )}
          >
            {product.description}
          </p>
        </div>
        <div className="flex justify-between items-center mt-auto">
          <div
            className={cn(
              "font-bold text-lg transition-colors duration-300",
              isDark ? "text-yellow-400 group-hover:text-yellow-300" : "text-amber-600 group-hover:text-amber-500"
            )}
          >
            ₹{product.price.toLocaleString()}
          </div>
          <Button
            size="sm"
            className={cn(
              "transition-all duration-300 transform hover:scale-105 shadow-sm hover:shadow-md",
              isDark ? "bg-yellow-400 text-black hover:bg-yellow-500" : "bg-amber-500 text-white hover:bg-amber-600"
            )}
            onClick={(e) => {
              e.stopPropagation(); // prevent redirect
              handleAddToCart();
            }}
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
};
