"use client";

import React, { useState, useEffect, useRef, forwardRef } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { useCart } from "@/app/context/CartContext";
import toast from "react-hot-toast";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { motion, useScroll, useTransform } from "framer-motion";
import axios from "axios";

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

export default function HomePage() {
  const [products, setProducts] = useState<ProductType[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const { theme, systemTheme } = useTheme();
  const currentTheme = theme === "system" ? systemTheme : theme;
  const isDark = currentTheme === "dark";

  const carouselRef = useRef<HTMLDivElement | null>(null);
  const smartphonesRef = useRef<HTMLDivElement | null>(null);
  const beautyRef = useRef<HTMLDivElement | null>(null);

  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  const heroScale = useTransform(scrollY, [0, 300], [1, 0.95]);

  const [autoplay] = useState(() =>
    Autoplay({ delay: 3000, stopOnInteraction: false })
  );

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get("/api/products");
        setProducts(data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching products:", err);
        setLoading(false);
      }
    };

    fetchProducts();
    const interval = setInterval(fetchProducts, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleAddToCart = async (product: ProductType) => {
    await addToCart({
      _id: product._id,
      name: product.title,
      price: product.price,
      quantity: 1,
      thumbnail: product.thumbnail,
    });
    toast.success(`${product.title} added to cart! 🛒`, { 
      duration: 4000,
      style: {
        background: isDark ? '#1f2937' : '#fff',
        color: isDark ? '#fbbf24' : '#d97706',
        border: `1px solid ${isDark ? '#fbbf24' : '#d97706'}`,
      },
    });
  };

  const scrollToSection = (ref: React.RefObject<HTMLDivElement | null>) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  if (loading) {
    return (
      <main className="bg-background text-foreground min-h-screen flex items-center justify-center transition-colors duration-300">
        <div className="flex flex-col items-center gap-4">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 border-4 border-amber-500 border-t-transparent rounded-full"
          />
          <p className={cn(
            "text-xl font-medium",
            isDark ? "text-yellow-400" : "text-amber-600"
          )}>
            Loading premium products...
          </p>
        </div>
      </main>
    );
  }

  const smartphones = products
    .filter((p) => p.category.toLowerCase() === "smartphones")
    .slice(0, 4);
  const beautyProducts = products
    .filter((p) => p.category.toLowerCase() === "beauty")
    .slice(0, 4);

  return (
    <main className="bg-background text-foreground transition-colors duration-300 overflow-hidden">
      <Navbar />

      {/* Hero Section - Enhanced with parallax */}
      <motion.section
        style={{ opacity: heroOpacity, scale: heroScale }}
        className={cn(
          "relative px-6 py-32 md:py-40 text-center overflow-hidden",
          isDark
            ? "bg-gradient-to-br from-gray-900 via-gray-800 to-black"
            : "bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50"
        )}
      >
        {/* Animated gradient orbs */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              x: [0, 100, 0],
              y: [0, -100, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
            className={cn(
              "absolute top-20 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-30",
              isDark ? "bg-yellow-400" : "bg-amber-400"
            )}
          />
          <motion.div
            animate={{
              x: [0, -100, 0],
              y: [0, 100, 0],
              scale: [1, 1.3, 1],
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
            className={cn(
              "absolute bottom-20 right-1/4 w-[500px] h-[500px] rounded-full blur-3xl opacity-20",
              isDark ? "bg-orange-400" : "bg-orange-300"
            )}
          />
        </div>

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />

        <div className="relative z-10 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className={cn(
              "inline-block px-4 py-2 rounded-full text-sm font-medium mb-6 backdrop-blur-sm",
              isDark 
                ? "bg-yellow-400/20 text-yellow-300 border border-yellow-400/30" 
                : "bg-amber-500/20 text-amber-700 border border-amber-500/30"
            )}>
              ✨ Premium Shopping Experience
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className={cn(
              "text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 leading-[1.1] tracking-tight",
              isDark 
                ? "bg-gradient-to-r from-yellow-200 via-yellow-400 to-amber-400 bg-clip-text text-transparent"
                : "bg-gradient-to-r from-amber-600 via-orange-600 to-yellow-600 bg-clip-text text-transparent"
            )}
          >
            Elevate Your
            <br />
            Shopping Game
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className={cn(
              "text-lg sm:text-xl md:text-2xl max-w-3xl mx-auto mb-12 leading-relaxed",
              isDark ? "text-gray-300" : "text-gray-700"
            )}
          >
            Discover curated collections, exclusive deals, and premium products
            <br className="hidden md:block" />
            tailored just for you.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex justify-center gap-4 flex-wrap"
          >
            <Button
              size="lg"
              onClick={() => scrollToSection(carouselRef)}
              className={cn(
                "text-base px-8 py-6 rounded-full font-semibold shadow-2xl transform hover:scale-105 transition-all duration-300",
                isDark
                  ? "bg-gradient-to-r from-yellow-400 to-amber-400 text-black hover:from-yellow-500 hover:to-amber-500"
                  : "bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:from-amber-600 hover:to-orange-600"
              )}
            >
              Start Shopping
              <motion.span
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="ml-2"
              >
                →
              </motion.span>
            </Button>

            <Button
              size="lg"
              onClick={() => scrollToSection(smartphonesRef)}
              variant="outline"
              className={cn(
                "text-base px-8 py-6 rounded-full font-semibold shadow-lg transform hover:scale-105 transition-all duration-300 backdrop-blur-sm",
                isDark
                  ? "border-2 border-yellow-400/50 text-yellow-400 hover:bg-yellow-400/10"
                  : "border-2 border-amber-600/50 text-amber-600 hover:bg-amber-600/10"
              )}
            >
              Browse Collection
            </Button>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex justify-center items-center gap-8 mt-16 flex-wrap"
          >
            {[
              { icon: "🚚", text: "Free Shipping" },
              { icon: "💳", text: "Secure Payment" },
              { icon: "↩️", text: "Easy Returns" },
              { icon: "⭐", text: "Premium Quality" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="text-2xl">{item.icon}</span>
                <span className={cn(
                  "text-sm font-medium",
                  isDark ? "text-gray-400" : "text-gray-600"
                )}>
                  {item.text}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className={cn(
            "w-6 h-10 rounded-full border-2 flex justify-center pt-2",
            isDark ? "border-yellow-400/30" : "border-amber-600/30"
          )}>
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className={cn(
                "w-1 h-2 rounded-full",
                isDark ? "bg-yellow-400" : "bg-amber-600"
              )}
            />
          </div>
        </motion.div>
      </motion.section>

      {/* Stats Section */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className={cn(
          "py-16 px-6",
          isDark ? "bg-gray-900/50" : "bg-white/50"
        )}
      >
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { number: "10K+", label: "Happy Customers" },
            { number: "500+", label: "Products" },
            { number: "50+", label: "Brands" },
            { number: "4.9", label: "Rating" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className={cn(
                "text-4xl md:text-5xl font-bold mb-2",
                isDark ? "text-yellow-400" : "text-amber-600"
              )}>
                {stat.number}
              </div>
              <div className={cn(
                "text-sm font-medium",
                isDark ? "text-gray-400" : "text-gray-600"
              )}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Offers Banner Carousel - Enhanced */}
      <motion.section
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-20 px-6 lg:px-12"
      >
        <div className="max-w-7xl mx-auto mb-12">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className={cn(
              "text-4xl md:text-5xl font-bold mb-4",
              isDark ? "text-yellow-400" : "text-amber-600"
            )}
          >
            Exclusive Deals
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className={cn(
              "text-lg",
              isDark ? "text-gray-400" : "text-gray-600"
            )}
          >
            Limited time offers on premium products
          </motion.p>
        </div>

        <div className="relative max-w-7xl mx-auto">
          <Carousel
            className="w-full"
            opts={{ loop: true }}
            plugins={[Autoplay({ delay: 4000 })]}
          >
            <CarouselContent className="flex gap-6">
              {[
                {
                  src: "https://i.pinimg.com/736x/95/30/ab/9530ab9f135fd90caf7096899daa88cb.jpg",
                  alt: "Flash Sale",
                  badge: "🔥 Hot Deal"
                },
                {
                  src: "https://i.pinimg.com/736x/3f/50/dc/3f50dc11de0c352f8ef7d5e046e476ee.jpg",
                  alt: "New Arrivals",
                  badge: "✨ New"
                },
                {
                  src: "https://i.pinimg.com/736x/61/fa/b8/61fab8d635fc9d03d8e43dacdd593db0.jpg",
                  alt: "Best Sellers",
                  badge: "⭐ Popular"
                },
              ].map((offer, index) => (
                <CarouselItem key={index} className="flex-[0_0_100%]">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className={cn(
                      "relative overflow-hidden rounded-2xl shadow-2xl cursor-pointer group",
                      isDark ? "bg-gray-900" : "bg-white"
                    )}
                  >
                    <div className="relative h-64 sm:h-80 md:h-96 overflow-hidden">
                      <img
                        src={offer.src}
                        alt={offer.alt}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                      
                      {/* Badge */}
                      <div className="absolute top-4 left-4">
                        <span className={cn(
                          "px-4 py-2 rounded-full text-sm font-semibold backdrop-blur-md",
                          isDark
                            ? "bg-yellow-400/90 text-black"
                            : "bg-white/90 text-amber-600"
                        )}>
                          {offer.badge}
                        </span>
                      </div>

                      {/* CTA Button */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="absolute bottom-6 left-6 right-6"
                      >
                        <Button
                          size="lg"
                          className={cn(
                            "w-full rounded-full font-semibold shadow-xl",
                            isDark
                              ? "bg-yellow-400 text-black hover:bg-yellow-500"
                              : "bg-white text-amber-600 hover:bg-gray-100"
                          )}
                        >
                          Shop Now
                          <motion.span
                            animate={{ x: [0, 4, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className="ml-2"
                          >
                            →
                          </motion.span>
                        </Button>
                      </motion.div>
                    </div>
                  </motion.div>
                </CarouselItem>
              ))}
            </CarouselContent>

            <CarouselPrevious className="left-4" />
            <CarouselNext className="right-4" />
          </Carousel>
        </div>
      </motion.section>

      {/* Featured Products Carousel - Enhanced */}
      <motion.section
        ref={carouselRef}
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className={cn(
          "py-20 px-6 lg:px-12",
          isDark ? "bg-gray-900/30" : "bg-amber-50/30"
        )}
      >
        <div className="max-w-7xl mx-auto mb-12">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className={cn(
              "text-4xl md:text-5xl font-bold mb-4",
              isDark ? "text-yellow-400" : "text-amber-600"
            )}
          >
            Featured Products
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className={cn(
              "text-lg",
              isDark ? "text-gray-400" : "text-gray-600"
            )}
          >
            Handpicked selections just for you
          </motion.p>
        </div>

        <div className="relative max-w-7xl mx-auto">
          <Carousel className="w-full" opts={{ loop: true }} plugins={[autoplay]}>
            <CarouselContent className="flex gap-6">
              {products.map((product, i) => (
                <CarouselItem
                  key={product._id}
                  className="flex-[0_0_85%] sm:flex-[0_0_50%] md:flex-[0_0_33%] lg:flex-[0_0_25%]"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <ProductCard
                      product={product}
                      isDark={isDark}
                      handleAddToCart={handleAddToCart}
                    />
                  </motion.div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-2" />
            <CarouselNext className="right-2" />
          </Carousel>
        </div>
      </motion.section>

      {/* Smartphones Section */}
      <Section
        ref={smartphonesRef}
        title="Smartphones 📱"
        products={smartphones}
        isDark={isDark}
        handleAddToCart={handleAddToCart}
        viewAllLink="/products"
      />

      {/* Beauty Section */}
      <Section
        ref={beautyRef}
        title="Beauty 💄"
        products={beautyProducts}
        isDark={isDark}
        handleAddToCart={handleAddToCart}
        viewAllLink="/products"
      />

      {/* Newsletter - Enhanced */}
      <Newsletter isDark={isDark} />

      <Footer />
    </main>
  );
}

// ====================== ProductCard Component - Enhanced ======================
type ProductCardProps = {
  product: ProductType;
  isDark: boolean;
  handleAddToCart: (product: ProductType) => void;
};

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isDark,
  handleAddToCart,
}) => {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col h-[480px]",
        isDark ? "bg-gray-900 border border-gray-800" : "bg-white border border-gray-100"
      )}
    >
      {/* Image */}
      <div className="relative overflow-hidden h-64 group">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* View Details Button */}
        <a
          href={`/products/${product._id}`}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
        >
          <motion.div
            initial={{ scale: 0.9 }}
            whileHover={{ scale: 1.05 }}
            className={cn(
              "px-6 py-3 rounded-full font-semibold backdrop-blur-md shadow-xl",
              isDark ? "bg-yellow-400/90 text-black" : "bg-white/90 text-amber-600"
            )}
          >
            View Details →
          </motion.div>
        </a>

        {/* Badges */}
        <div className="absolute top-3 left-3 right-3 flex justify-between items-start">
          <span
            className={cn(
              "text-xs font-bold px-3 py-1.5 rounded-full backdrop-blur-md",
              isDark ? "bg-yellow-400/90 text-black" : "bg-amber-500/90 text-white"
            )}
          >
            {product.category}
          </span>
          <span className="flex items-center gap-1 text-xs font-bold px-3 py-1.5 rounded-full bg-green-500/90 backdrop-blur-md text-white">
            <span>⭐</span>
            {product.rating.toFixed(1)}
          </span>
        </div>

        {/* Stock indicator */}
        {product.stock < 10 && (
          <div className="absolute bottom-3 left-3">
            <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-red-500/90 backdrop-blur-md text-white">
              Only {product.stock} left!
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col justify-between flex-grow">
        <div>
          <h3
            className={cn(
              "text-lg font-bold mb-2 line-clamp-2 transition-colors duration-300",
              isDark 
                ? "text-white group-hover:text-yellow-400" 
                : "text-gray-900 group-hover:text-amber-600"
            )}
          >
            {product.title}
          </h3>
          <p
            className={cn(
              "text-sm line-clamp-2 mb-4",
              isDark ? "text-gray-400" : "text-gray-600"
            )}
          >
            {product.description}
          </p>
        </div>

        <div className="space-y-3">
          {/* Price and Add to Cart */}
          <div className="flex justify-between items-center">
            <div>
              <div className={cn(
                "text-2xl font-bold",
                isDark ? "text-yellow-400" : "text-amber-600"
              )}>
                ₹{product.price.toLocaleString()}
              </div>
              <div className="text-xs text-gray-500 line-through">
                ₹{(product.price * 1.2).toLocaleString()}
              </div>
            </div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                size="sm"
                className={cn(
                  "rounded-full font-semibold shadow-lg",
                  isDark
                    ? "bg-yellow-400 text-black hover:bg-yellow-500"
                    : "bg-amber-500 text-white hover:bg-amber-600"
                )}
                onClick={() => handleAddToCart(product)}
              >
                Add to Cart
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// ====================== Section Component - Enhanced ======================
type SectionProps = {
  title: string;
  products: ProductType[];
  isDark: boolean;
  handleAddToCart: (product: ProductType) => void;
  viewAllLink: string;
};

const Section = forwardRef<HTMLDivElement, SectionProps>(
  ({ title, products, isDark, handleAddToCart, viewAllLink }, ref) => {
    return (
      <motion.section
        ref={ref}
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-20 px-6 lg:px-12"
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 max-w-7xl mx-auto gap-4">
          <div>
            <h2
              className={cn(
                "text-4xl md:text-5xl font-bold mb-2",
                isDark ? "text-yellow-400" : "text-amber-600"
              )}
            >
              {title}
            </h2>
            <p className={cn(
              "text-base",
              isDark ? "text-gray-400" : "text-gray-600"
            )}>
              Explore our curated collection
            </p>
          </div>
          <Button
            size="lg"
            asChild
            className={cn(
              "rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300",
              isDark
                ? "bg-yellow-400 text-black hover:bg-yellow-500"
                : "bg-amber-500 text-white hover:bg-amber-600"
            )}
          >
            <a href={viewAllLink}>
              View All
              <motion.span
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="ml-2"
              >
                →
              </motion.span>
            </a>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {products.map((product, i) => (
            <motion.div
              key={product._id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <ProductCard
                product={product}
                isDark={isDark}
                handleAddToCart={handleAddToCart}
              />
            </motion.div>
          ))}
        </div>
      </motion.section>
    );
  }
);
Section.displayName = "Section";

// ====================== Newsletter Component ======================
type NewsletterProps = { isDark: boolean };

const Newsletter: React.FC<NewsletterProps> = ({ isDark }) => {
  return (
    <section
      className={cn(
        "py-16 px-6 lg:px-12 rounded-t-3xl shadow-lg max-w-4xl mx-auto my-16",
        isDark ? "bg-neutral-900" : "bg-white"
      )}
    >
      <div className="text-center">
        <h2
          className={cn(
            "text-3xl font-bold mb-6",
            isDark ? "text-yellow-400" : "text-amber-600"
          )}
        >
          Subscribe to our Newsletter
        </h2>
        <p className="text-muted-foreground mb-6">
          Stay updated with the latest products and exclusive offers.
        </p>
        <form className="flex flex-col sm:flex-row gap-4 justify-center">
          <input
            type="email"
            placeholder="Enter your email"
            className={cn(
              "flex-1 px-4 py-3 rounded-lg border focus:outline-none transition-colors duration-300",
              isDark
                ? "bg-neutral-800 border-yellow-400 text-white placeholder:text-gray-400 focus:border-yellow-500"
                : "bg-gray-100 border-amber-500 text-gray-900 placeholder:text-gray-500 focus:border-amber-600"
            )}
          />
          <Button
            size="lg"
            className={cn(
              isDark
                ? "bg-yellow-400 text-black hover:bg-yellow-500"
                : "bg-amber-500 text-white hover:bg-amber-600"
            )}
          >
            Subscribe
          </Button>
        </form>
      </div>
    </section>
  );
};
