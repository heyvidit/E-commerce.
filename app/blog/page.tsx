"use client";

import React, { useEffect, useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { Poppins, Inter } from "next/font/google";
import Link from "next/link";

// Fonts
const poppins = Poppins({ weight: "600", subsets: ["latin"] });
const inter = Inter({ subsets: ["latin"] });

type BlogPost = {
  _id: string;
  title: string;
  summary: string;
  coverImage: string; // local path
  category: string;
  author: string;
  date: string;
  slug: string;
};

export default function BlogPage() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [posts, setPosts] = useState<BlogPost[]>([]);

  useEffect(() => {
    setPosts([
      {
        _id: "1",
        title: "Top 10 Must-Have Gadgets of 2025",
        summary:
          "Discover the coolest tech gadgets that will redefine your lifestyle this year.",
        coverImage:
          "https://png.pngtree.com/background/20240114/original/pngtree-gadgets-in-a-striking-3d-dim-environment-picture-image_7276667.jpg",
        category: "Tech",
        author: "Alex Johnson",
        date: "2025-10-20",
        slug: "top-10-gadgets-2025",
      },
      {
        _id: "2",
        title: "How Sustainable Fashion is Changing E-commerce",
        summary:
          "The rise of eco-friendly brands and how Shopify sellers can join the green movement.",
        coverImage:
          "https://stage-cdnblog.dataweave.com/wp-content/uploads/2022/07/the-role-of-e-commerce-in-sustainable-fashion-dataweave-2.jpg",
        category: "Fashion",
        author: "Jamie Lee",
        date: "2025-09-05",
        slug: "sustainable-fashion-ecommerce",
      },
      {
        _id: "3",
        title: "Shopify vs Amazon: Which Platform Wins in 2025?",
        summary:
          "An in-depth comparison between Shopify and Amazon from the perspective of modern merchants.",
        coverImage: "https://i.ytimg.com/vi/CXuLqUwhk7A/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAlcpXSXQRyfr-eKyhJybn6BvRyrg",
        category: "Business",
        author: "Taylor Brooks",
        date: "2025-08-15",
        slug: "shopify-vs-amazon-2025",
      },
    ]);
  }, []);

  return (
    <main
      className={cn(
        "min-h-screen transition-colors duration-500 ease-in-out",
        isDark ? "bg-neutral-950 text-white" : "bg-gray-50 text-gray-900"
      )}
    >
      <Navbar />

      {/* Hero Section */}
      <section className="py-16 md:py-24 text-center px-6 opacity-0 animate-fadeIn">
        <h1
          className={cn(
            "text-4xl md:text-5xl font-extrabold mb-4 transition-colors duration-500",
            isDark ? "text-yellow-400" : "text-amber-600",
            poppins.className
          )}
        >
          Shopify Blog
        </h1>
        <p
          className={cn(
            "text-base md:text-lg max-w-2xl mx-auto transition-colors duration-500",
            inter.className,
            isDark ? "text-gray-300" : "text-gray-700"
          )}
        >
          Stay updated with the latest trends, tips, and insights in e-commerce,
          technology, and design.
        </p>
      </section>

      {/* Blog Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post, index) => (
          <Link key={post._id} href={`/blog/${post.slug}`}>
            <div
              className={cn(
                "group relative rounded-2xl overflow-hidden shadow-lg transition-transform duration-500 ease-out transform hover:scale-105 hover:shadow-2xl hover:-translate-y-1",
                isDark
                  ? "bg-neutral-900 text-white hover:bg-neutral-800"
                  : "bg-white text-gray-900 hover:bg-gray-100"
              )}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="h-56 w-full overflow-hidden">
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-6">
                <span
                  className={cn(
                    "text-xs uppercase font-semibold tracking-wide mb-2 inline-block transition-colors duration-500",
                    isDark ? "text-yellow-400" : "text-amber-600"
                  )}
                >
                  {post.category}
                </span>
                <h3
                  className={cn(
                    "text-xl font-semibold mb-2 transition-colors duration-500",
                    poppins.className
                  )}
                >
                  {post.title}
                </h3>
                <p
                  className={cn(
                    "text-sm mb-4 line-clamp-3 transition-colors duration-500",
                    inter.className,
                    isDark ? "text-gray-400" : "text-gray-600"
                  )}
                >
                  {post.summary}
                </p>
                <div className="flex items-center justify-between text-sm">
                  <span
                    className={cn(
                      "transition-colors duration-500",
                      isDark ? "text-gray-400" : "text-gray-500"
                    )}
                  >
                    By {post.author}
                  </span>
                  <span
                    className={cn(
                      "transition-colors duration-500",
                      isDark ? "text-gray-500" : "text-gray-400"
                    )}
                  >
                    {new Date(post.date).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </section>

      <Footer />

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out forwards;
        }
      `}</style>
    </main>
  );
}
