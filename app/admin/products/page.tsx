"use client";

import React, { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/app/context/AuthContext";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { FiEdit, FiTrash2, FiPlus, FiSearch } from "react-icons/fi";

interface Product {
  _id: string;
  title: string;
  price: number;
  thumbnail: string;
  description: string;
  stock: number;
  rating: number;
  category: string;
  brand: string;
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const { user, loading: loadingAuth } = useAuth();
  const router = useRouter();

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get("/api/products");
        setProducts(data);
        setFilteredProducts(data);
      } catch (err: any) {
        setError(err?.response?.data?.message || "Failed to fetch products");
      } finally {
        setLoadingProducts(false);
      }
    };

    if (user && user.role === "admin") {
      fetchProducts();
    } else {
      setLoadingProducts(false);
    }
  }, [user]);

  const categories = useMemo(
    () => ["All", ...new Set(products.map((p) => p.category))],
    [products]
  );

  // Filter products based on search and category
  useEffect(() => {
    let results = products;

    if (selectedCategory !== "All") {
      results = results.filter(
        (p) => p.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    if (search.trim()) {
      const query = search.toLowerCase();
      results = results.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.brand.toLowerCase().includes(query) ||
          p._id.toLowerCase().includes(query)
      );
    }

    setFilteredProducts(results);
  }, [search, selectedCategory, products]);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    try {
      await axios.delete(`/api/products/${id}`);
      setProducts(products.filter((p) => p._id !== id));
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to delete product");
    }
  };

  if (loadingAuth || loadingProducts)
    return (
      <div className="flex justify-center items-center h-64 text-lg font-medium text-gray-600 animate-pulse">
        Loading products...
      </div>
    );

  if (!user)
    return (
      <div className="max-w-2xl mx-auto p-4 text-center text-red-600 font-semibold">
        Please login first to view this page.
      </div>
    );

  if (user.role !== "admin")
    return (
      <div className="max-w-2xl mx-auto p-4 text-center text-red-600 font-semibold">
        Unauthorized access.
      </div>
    );

  return (
    <div className="flex flex-col gap-6 max-w-7xl mx-auto p-6 bg-white rounded-lg shadow-md">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
        <h1 className="text-3xl font-extrabold text-gray-900">Products</h1>
        <Button
          onClick={() => router.push("/admin/products/new")}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded shadow transition"
        >
          <FiPlus /> Add New Product
        </Button>
      </div>

      {/* Search + Category Filter */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        {/* Search */}
        <div className="relative flex-1">
          <FiSearch className="absolute top-3 left-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search by ID, title or brand..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-gray-800 placeholder-gray-400"
          />
        </div>

        {/* Category Dropdown */}
        <div className="w-48">
          <label className="sr-only">Filter by Category</label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="mb-4 rounded bg-red-100 text-red-800 px-4 py-2 font-medium shadow-sm">
          {error}
        </div>
      )}

      {/* Products Table */}
      {filteredProducts.length === 0 ? (
        <p className="text-center text-gray-600 text-lg font-medium">
          No products found.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full table-auto text-left border-collapse">
            <thead className="bg-gray-50">
              <tr>
                {[
                  "ID",
                  "Thumbnail",
                  "Title",
                  "Price",
                  "Stock",
                  "Rating",
                  "Brand",
                  "Category",
                  "Actions",
                ].map((header) => (
                  <th
                    key={header}
                    className="px-3 py-2 text-gray-700 uppercase text-sm font-semibold border-b border-gray-200"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product, idx) => (
                <tr
                  key={product._id}
                  className={`transition hover:bg-gray-50 ${
                    idx % 2 === 0 ? "bg-white" : "bg-gray-50"
                  }`}
                >
                  <td className="px-3 py-2 text-gray-700 font-mono text-sm break-words max-w-[120px]">
                    {product._id}
                  </td>
                  <td className="px-3 py-2">
                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      className="w-16 h-16 object-cover rounded-md border border-gray-200"
                    />
                  </td>
                  <td className="px-3 py-2 font-medium text-gray-900 max-w-[150px] break-words">
                    {product.title}
                  </td>
                  <td className="px-3 py-2 text-gray-700">₹{product.price}</td>
                  <td className="px-3 py-2 text-gray-700">{product.stock}</td>
                  <td className="px-3 py-2 text-gray-700">{product.rating}</td>
                  <td className="px-3 py-2 text-gray-700 max-w-[120px] break-words">
                    {product.brand}
                  </td>
                  <td className="px-3 py-2 text-gray-700 max-w-[120px] break-words">
                    {product.category}
                  </td>
                  <td className="px-3 py-2 flex gap-2 flex-wrap">
                    <Button
                      onClick={() =>
                        router.push(`/admin/products/${product._id}/edit`)
                      }
                      className="flex items-center gap-1 bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded shadow-sm transition text-sm"
                    >
                      <FiEdit /> Edit
                    </Button>
                    <Button
                      variant="destructive"
                      onClick={() => handleDelete(product._id)}
                      className="flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded shadow-sm transition text-sm"
                    >
                      <FiTrash2 /> Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
