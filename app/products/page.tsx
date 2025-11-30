"use client";

import React from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductCard from "./ProductCard"; // adjust path if needed
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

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

export default function ProductPage() {
  const { theme } = useTheme();
  const [products, setProducts] = React.useState<Product[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    let interval: ReturnType<typeof setInterval>;

    const fetchProducts = async () => {
      try {
        const res = await fetch("/api/products");
        if (!res.ok) throw new Error("Network response not ok");
        const data: Product[] = await res.json();
        setProducts(data);
      } catch (err) {
        console.error("Failed to fetch products:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts(); // initial fetch
    interval = setInterval(fetchProducts, 10000); // fetch every 10 seconds

    return () => clearInterval(interval); // cleanup
  }, []);

  // Dynamic classes for light/dark themes
  const mainBg = theme === "dark" ? "bg-neutral-950" : "bg-white";
  const mainText = theme === "dark" ? "text-white" : "text-gray-900";
  const sectionBg = theme === "dark" ? "bg-neutral-900" : "bg-gray-50";
  const headingColor = theme === "dark" ? "text-yellow-400" : "text-orange-500";
  const subTextColor = theme === "dark" ? "text-gray-400" : "text-gray-700";

  if (loading) {
    return (
      <main className={cn(mainBg, "min-h-screen flex items-center justify-center")}>
        <p className={cn(headingColor, "text-xl")}>Loading products...</p>
      </main>
    );
  }

  return (
    <main className={cn(mainBg, mainText, "min-h-screen")}>
      <Navbar />

      {/* Header Section */}
      <section className={cn("px-6 py-16 text-center", sectionBg)}>
        <h1 className={cn("text-5xl font-extrabold mb-4", headingColor)}>Products</h1>
        <p className={cn("text-lg max-w-xl mx-auto", subTextColor)}>
          Browse our curated selection of tech, beauty, and accessories.
        </p>
      </section>

      {/* Products Grid */}
      <section className="py-16 px-6 lg:px-12">
        <h2 className={cn("text-3xl font-bold mb-10 text-center", headingColor)}>
          Browse All Products
        </h2>

        {products.length === 0 ? (
          <p className={cn("text-center text-lg", subTextColor)}>No products available.</p>
        ) : (
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 max-w-7xl mx-auto">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}
