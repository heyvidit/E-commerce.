"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { useAuth } from "@/app/context/AuthContext";
import { Button } from "@/components/ui/button";
import { toast } from "react-hot-toast";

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

interface Props {
  params: { id: string }; // ✅ corrected — not a Promise
}

export default function EditProductPage({ params }: Props) {
  const { id } = params; // ✅ directly destructure id
  const router = useRouter();
  const { user, loading: loadingAuth } = useAuth();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // ✅ Fetch product only if user is admin
  useEffect(() => {
    if (!id || !user) return;

    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(`/api/products/${id}`);
        setProduct(data);
      } catch (err: any) {
        setError(err?.response?.data?.message || "Failed to fetch product");
      } finally {
        setLoading(false);
      }
    };

    if (user.role === "admin") {
      fetchProduct();
    } else {
      setLoading(false);
    }
  }, [id, user]);

  const handleChange = (field: keyof Product, value: string | number) => {
    if (!product) return;

    // Convert numeric fields to numbers
    if (["price", "stock", "rating"].includes(field)) {
      const num = Number(value);
      setProduct({ ...product, [field]: isNaN(num) ? 0 : num });
    } else {
      setProduct({ ...product, [field]: value });
    }
  };

  const handleSave = async () => {
    if (!product) return;

    setSaving(true);
    setError("");

    try {
      await axios.put(`/api/products/${id}`, product);
      toast.success("Product updated successfully!");
      router.push("/admin/products");
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to update product");
    } finally {
      setSaving(false);
    }
  };

  // ✅ Conditional rendering for states
  if (loadingAuth || loading)
    return (
      <div className="flex justify-center items-center h-64 text-lg text-gray-600 font-medium">
        Loading...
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

  if (!product)
    return (
      <div className="max-w-2xl mx-auto p-4 text-center text-gray-600 font-medium">
        Product not found.
      </div>
    );

  return (
    <div className="max-w-3xl mx-auto p-8 bg-white rounded-lg shadow-lg">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Edit Product</h1>

      {error && (
        <div className="mb-6 rounded bg-red-100 text-red-700 px-4 py-2 font-medium">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-5">
        {[
          { label: "Title", field: "title", type: "text" },
          { label: "Price", field: "price", type: "number" },
          { label: "Thumbnail URL", field: "thumbnail", type: "text" },
          { label: "Description", field: "description", type: "textarea" },
          { label: "Stock", field: "stock", type: "number" },
          { label: "Rating", field: "rating", type: "number", step: 0.1 },
          { label: "Brand", field: "brand", type: "text" },
          { label: "Category", field: "category", type: "text" },
        ].map(({ label, field, type, step }) => (
          <div key={field}>
            <label className="block mb-2 font-medium text-gray-600">{label}</label>
            {type === "textarea" ? (
              <textarea
                value={(product as any)[field]}
                onChange={(e) => handleChange(field as keyof Product, e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 shadow-sm focus:ring-2 focus:ring-blue-300 text-gray-700"
              />
            ) : (
              <input
                type={type}
                step={step}
                value={(product as any)[field]}
                onChange={(e) =>
                  handleChange(
                    field as keyof Product,
                    type === "number" ? Number(e.target.value) : e.target.value
                  )
                }
                className="w-full border border-gray-300 rounded-md px-3 py-2 shadow-sm focus:ring-2 focus:ring-blue-300 text-gray-700"
              />
            )}
          </div>
        ))}

        <div className="flex justify-end mt-6">
          <Button
            onClick={handleSave}
            disabled={saving}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg shadow transition"
          >
            {saving ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </div>
    </div>
  );
}
