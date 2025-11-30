"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useCart } from "@/app/context/CartContext";
import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";
import { toast } from "sonner";

interface Product {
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
}

interface QuickViewModalProps {
  product: Product | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function QuickViewModal({
  product,
  open,
  onOpenChange,
}: QuickViewModalProps) {
  const { addToCart } = useCart();
  const { theme } = useTheme();
  const [currentImage, setCurrentImage] = React.useState(0);

  if (!product) return null;

  const images =
    product.images && product.images.length > 0
      ? product.images
      : [product.thumbnail];

  const handlePrevImage = () => {
    setCurrentImage((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setCurrentImage((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const renderStars = (rating = 0) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <svg
          key={i}
          className={cn(
            "w-5 h-5",
            i <= rating ? "text-yellow-400" : "text-gray-300"
          )}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.97a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.384 2.455a1 1 0 00-.364 1.118l1.287 3.97c.3.92-.755 1.688-1.538 1.118L10 13.347l-3.384 2.455c-.783.57-1.838-.197-1.538-1.118l1.287-3.97a1 1 0 00-.364-1.118L3.616 9.397c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.97z" />
        </svg>
      );
    }
    return stars;
  };

  const handleAddToCart = () => {
    addToCart({
      _id: product._id,
      name: product.title,
      price: product.price,
      quantity: 1,
      thumbnail: product.thumbnail,
    });

    // Toast notification like in Home.tsx
    toast.success(`${product.title} added to cart! 🛒`, { duration: 4000 });

    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={cn(
          "backdrop-blur-sm animate-fade-in sm:max-w-[600px] rounded-xl transition-colors duration-300",
          theme === "dark" ? "bg-neutral-900 text-white" : "bg-white text-gray-900"
        )}
      >
        <DialogHeader className="flex justify-between items-center">
          <DialogTitle className="text-2xl font-semibold">{product.title}</DialogTitle>
          <DialogClose asChild />
        </DialogHeader>

        <div className="flex flex-col md:flex-row gap-5 mt-4">
          {/* Image carousel */}
          <div className="relative w-full md:w-1/2 h-64 rounded-lg overflow-hidden">
            <img
              src={images[currentImage]}
              alt={`${product.title} image ${currentImage + 1}`}
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            />
            {images.length > 1 && (
              <>
                <button
                  onClick={handlePrevImage}
                  className="absolute top-1/2 left-2 -translate-y-1/2 bg-black bg-opacity-40 text-white rounded-full p-1 hover:bg-opacity-70 transition cursor-pointer"
                  aria-label="Previous image"
                >
                  ‹
                </button>
                <button
                  onClick={handleNextImage}
                  className="absolute top-1/2 right-2 -translate-y-1/2 bg-black bg-opacity-40 text-white rounded-full p-1 hover:bg-opacity-70 transition cursor-pointer"
                  aria-label="Next image"
                >
                  ›
                </button>
              </>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col justify-between flex-grow max-h-[256px] overflow-auto">
            <p className="text-sm opacity-80 mb-4">{product.description}</p>

            {/* Ratings */}
            {product.rating !== undefined && (
              <div className="flex items-center space-x-2 mb-2">
                <div className="flex">{renderStars(Math.round(product.rating))}</div>
                <span className="text-sm opacity-70">({product.rating.toFixed(1)})</span>
              </div>
            )}

            {/* Stock */}
            {product.stock !== undefined && (
              <p
                className={cn(
                  "text-sm font-semibold",
                  product.stock > 0 ? "text-green-600" : "text-red-600"
                )}
              >
                {product.stock > 0 ? `In Stock: ${product.stock}` : "Out of Stock"}
              </p>
            )}

            <div className="flex items-center justify-between mt-auto">
              <span
                className={cn(
                  "text-xl font-bold transition-colors",
                  theme === "dark" ? "text-yellow-400" : "text-orange-500"
                )}
              >
                ₹{product.price.toLocaleString()}
              </span>
              <Button
                disabled={product.stock === 0}
                onClick={handleAddToCart}
                className={cn(
                  "transition-all duration-300 font-semibold",
                  theme === "dark"
                    ? "bg-yellow-400 text-black hover:bg-yellow-500"
                    : "bg-orange-500 text-white hover:bg-orange-600",
                  product.stock === 0 ? "opacity-50 cursor-not-allowed" : ""
                )}
              >
                Add to Cart
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
