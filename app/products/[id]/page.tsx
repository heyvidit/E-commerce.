"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { useCart } from "@/app/context/CartContext";
import toast from "react-hot-toast";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import axios from "axios";
import { Poppins, Inter } from "next/font/google";

// Fonts
const poppins = Poppins({ weight: "700", subsets: ["latin"] });
const inter = Inter({ subsets: ["latin"] });

export type ProductType = {
  _id: string;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
  category: string;
  brand: string;
  stock: number;
  rating: number;
};

export type ReviewType = {
  _id?: string;
  productId: string;
  name: string;
  comment: string;
  rating: number;
};

const ProductPage: React.FC = () => {
  const params = useParams() as { id?: string | string[] };
  const router = useRouter();
  const { addToCart } = useCart();
  const { theme, systemTheme } = useTheme();
  const currentTheme = theme === "system" ? systemTheme : theme;
  const isDark = currentTheme === "dark";

  const id = Array.isArray(params?.id) ? params.id[0] : params?.id;

  const [product, setProduct] = useState<ProductType | null>(null);
  const [reviews, setReviews] = useState<ReviewType[]>([]);
  const [newReview, setNewReview] = useState<ReviewType>({
    productId: id || "",
    name: "",
    comment: "",
    rating: 5,
  });
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [suggestedProducts, setSuggestedProducts] = useState<ProductType[]>([]);

  // Fetch product
  useEffect(() => {
    if (!id) return;

    const fetchProduct = async () => {
      try {
        const { data } = await axios.get<ProductType>(`/api/products/${id}`);
        setProduct(data);
      } catch (err: any) {
        console.error(err);
        setError(err.response?.data?.message || "Failed to fetch product.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  // Fetch reviews
  const fetchReviews = async () => {
    if (!id) return;
    try {
      const { data } = await axios.get<ReviewType[]>(`/api/reviews?productId=${id}`);
      setReviews(data);
    } catch (err) {
      console.error("Failed to fetch reviews", err);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [id]);

  // Fetch suggested products
  useEffect(() => {
    if (!product) return;

    const fetchSuggested = async () => {
      try {
        const { data } = await axios.get<ProductType[]>(
          `/api/products?category=${product.category}&exclude=${product._id}`
        );
        setSuggestedProducts(data);
      } catch (err) {
        console.error("Failed to fetch suggested products", err);
      }
    };

    fetchSuggested();
  }, [product]);

  const handleAddToCart = async () => {
    if (!product) return;
    await addToCart({
      _id: product._id,
      name: product.title,
      price: product.price,
      quantity: 1,
      thumbnail: product.thumbnail,
    });
    toast.success(`${product.title} added to cart! 🛒`, { duration: 4000 });
  };

  const handleReviewSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const { data } = await axios.post<ReviewType>("/api/reviews", newReview);
      setReviews((prev) => [data, ...prev]); // Add new review on top
      toast.success("Review submitted!");
      setNewReview({ ...newReview, name: "", comment: "", rating: 5 });
    } catch (err) {
      toast.error("Failed to submit review.");
      console.error(err);
    }
  };

  if (loading)
    return (
      <main className="bg-background text-foreground min-h-screen flex items-center justify-center transition-colors duration-300">
        <p className={isDark ? "text-yellow-400 text-xl" : "text-amber-600 text-xl"}>
          Loading product...
        </p>
      </main>
    );

  if (error)
    return (
      <main className="bg-background text-foreground min-h-screen flex flex-col items-center justify-center transition-colors duration-300">
        <p className={isDark ? "text-yellow-400 text-xl" : "text-amber-600 text-xl"}>{error}</p>
        <Button className="mt-4" onClick={() => router.back()}>
          Go Back
        </Button>
      </main>
    );

  if (!product)
    return (
      <main className="bg-background text-foreground min-h-screen flex flex-col items-center justify-center transition-colors duration-300">
        <p className={isDark ? "text-yellow-400 text-xl" : "text-amber-600 text-xl"}>Product not found.</p>
        <Button className="mt-4" onClick={() => router.back()}>
          Go Back
        </Button>
      </main>
    );

  return (
    <main className="bg-background text-foreground transition-colors duration-300">
      <Navbar />

      {/* Product Section */}
      <motion.section
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-16 px-6 lg:px-12 max-w-6xl mx-auto"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Product Image */}
          <div className="relative overflow-hidden rounded-2xl shadow-lg">
            <img
              src={product.thumbnail}
              alt={product.title}
              className={cn(
                "w-full h-[400px] sm:h-[500px] md:h-[550px] object-cover transition-transform duration-500 hover:scale-105",
                isDark ? "bg-neutral-900" : "bg-white"
              )}
            />
            <div className="absolute inset-0 bg-white/0 hover:bg-white/30 transition duration-300"></div>
          </div>

          {/* Product Details */}
          <div className="flex flex-col justify-between">
            <div>
              <h1 className={cn("text-4xl mb-4", isDark ? "text-yellow-400" : "text-amber-600", poppins.className)}>
                {product.title}
              </h1>
              <p className={cn("text-gray-500 mb-4", isDark ? "text-gray-300" : "text-gray-700", inter.className)}>
                Category: {product.category} | Brand: {product.brand}
              </p>
              <p className={cn("text-lg mb-4", isDark ? "text-white" : "text-gray-900", inter.className)}>
                {product.description}
              </p>
              <p className={cn("text-2xl font-bold mb-4", isDark ? "text-yellow-400" : "text-amber-600", poppins.className)}>
                ₹{product.price.toLocaleString()}
              </p>
              <p className={cn("mb-4", isDark ? "text-gray-300" : "text-gray-700", inter.className)}>
                Stock: {product.stock} | Rating: {product.rating} ⭐
              </p>
            </div>

            <div className="flex gap-4 mt-6 flex-wrap">
              <Button
                size="lg"
                className={cn(
                  isDark
                    ? "bg-yellow-400 text-black hover:bg-yellow-500"
                    : "bg-amber-500 text-white hover:bg-amber-600",
                  "shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 ease-out"
                )}
                onClick={handleAddToCart}
              >
                Add to Cart
              </Button>

              <Button
                size="lg"
                asChild
                className={cn(
                  isDark
                    ? "bg-neutral-900 border-yellow-400 text-yellow-400 hover:bg-yellow-500 hover:text-black"
                    : "bg-white border-amber-500 text-amber-500 hover:bg-amber-600 hover:text-white",
                  "shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300 ease-out"
                )}
              >
                <a href={`/`} rel="noopener noreferrer">
                  Go Back
                </a>
              </Button>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Review Section */}
      <motion.section
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-12 px-6 lg:px-12 max-w-6xl mx-auto"
      >
        <h2 className={cn("text-3xl font-bold mb-6", isDark ? "text-yellow-400" : "text-amber-600", poppins.className)}>
          Reviews
        </h2>

        {/* Review Form */}
        <form className="mb-8 flex flex-col gap-4" onSubmit={handleReviewSubmit}>
          <input
            className={cn("p-3 border rounded", isDark ? "bg-neutral-800 border-gray-600 text-white" : "bg-white border-gray-300 text-gray-900")}
            type="text"
            placeholder="Your Name"
            value={newReview.name}
            required
            onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
          />
          <textarea
            className={cn("p-3 border rounded", isDark ? "bg-neutral-800 border-gray-600 text-white" : "bg-white border-gray-300 text-gray-900")}
            placeholder="Write your review"
            value={newReview.comment}
            required
            onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
          />
          <input
            type="number"
            min={1}
            max={5}
            value={newReview.rating}
            onChange={(e) => setNewReview({ ...newReview, rating: Number(e.target.value) })}
            className={cn("p-3 border rounded w-24", isDark ? "bg-neutral-800 border-gray-600 text-white" : "bg-white border-gray-300 text-gray-900")}
          />
          <Button type="submit" size="lg">
            Submit Review
          </Button>
        </form>

        {/* Existing Reviews */}
        <div className="flex flex-col gap-4">
          {reviews.length === 0 ? (
            <p className={cn(isDark ? "text-gray-300" : "text-gray-700", inter.className)}>No reviews yet. Be the first!</p>
          ) : (
            reviews.map((rev) => (
              <div key={rev._id} className={cn("p-4 rounded shadow", isDark ? "bg-neutral-900 text-white" : "bg-white text-gray-900")}>
                <p className={cn("font-semibold", poppins.className)}>{rev.name}</p>
                <p className={inter.className}>{rev.comment}</p>
                <p className={cn("text-sm mt-1", isDark ? "text-gray-400" : "text-gray-600")}>
                  Rating: {rev.rating} ⭐
                </p>
              </div>
            ))
          )}
        </div>
      </motion.section>

      {/* Suggested Products Section */}
      {suggestedProducts.length > 0 && (
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="py-12 px-6 lg:px-12 max-w-6xl mx-auto"
        >
          <h2 className={cn("text-3xl font-bold mb-6", isDark ? "text-yellow-400" : "text-amber-600", poppins.className)}>
            You Might Also Like
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {suggestedProducts.map((prod) => (
              <div
                key={prod._id}
                className={cn(
                  "border rounded-lg overflow-hidden shadow hover:shadow-lg transition-transform transform hover:scale-105",
                  isDark ? "border-gray-600 bg-neutral-900" : "border-gray-200 bg-white"
                )}
              >
                <a href={`/products/${prod._id}`}>
                  <img src={prod.thumbnail} alt={prod.title} className="w-full h-48 object-cover" />
                  <div className="p-4">
                    <h3 className={cn("font-semibold mb-2", poppins.className)}>{prod.title}</h3>
                    <p className={cn(isDark ? "text-gray-300" : "text-gray-700", inter.className)}>
                      ₹{prod.price.toLocaleString()}
                    </p>
                  </div>
                </a>
              </div>
            ))}
          </div>
        </motion.section>
      )}

      <Footer />
    </main>
  );
};

export default ProductPage;
