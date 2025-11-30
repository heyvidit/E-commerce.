"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type Product = {
  id: number;
  title: string;
  description?: string;
  price: number;
  brand?: string;
  category?: string;
  thumbnail: string;
  stock?: number;
  rating?: number;
};

interface CategoryCarouselProps {
  title: string;
  products: Product[];
}

export default function CategoryCarousel({ title, products }: CategoryCarouselProps) {
  return (
    <section className="my-8">
      <h2 className="text-2xl font-bold mb-4">{title}</h2>

      <div
        className={cn(
          "flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory py-2",
          "scrollbar-thin scrollbar-thumb-amber-500 scrollbar-track-gray-200 dark:scrollbar-track-neutral-800 dark:scrollbar-thumb-yellow-400"
        )}
      >
        {products.map((product) => (
          <div key={product.id} className="snap-start flex-shrink-0 w-[250px]">
            <Card className="h-full flex flex-col">
              <img
                src={product.thumbnail}
                alt={product.title}
                className="h-40 w-full object-cover rounded-t-md"
              />
              <CardContent className="flex-1 flex flex-col justify-between">
                <CardHeader className="p-2">
                  <CardTitle className="text-base">{product.title}</CardTitle>
                  {product.description && (
                    <CardDescription className="text-sm text-gray-400 dark:text-gray-300">
                      {product.description}
                    </CardDescription>
                  )}
                </CardHeader>
                <CardFooter className="p-2 flex justify-between items-center">
                  <span className="font-semibold">${product.price.toFixed(2)}</span>
                  {product.rating && (
                    <span className="text-yellow-400 font-medium">{product.rating}★</span>
                  )}
                </CardFooter>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </section>
  );
}
