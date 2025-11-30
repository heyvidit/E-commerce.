"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/app/context/AuthContext";

export default function NewProductPage() {
  const { user } = useAuth();
  const router = useRouter();

  const [formData, setFormData] = useState({
    title: "",
    price: "",
    thumbnail: "",
    description: "",
    stock: "",
    rating: "",
    category: "",
    brand: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!user)
    return (
      <div className="max-w-2xl mx-auto p-4 text-center text-red-600 font-semibold">
        Please login first.
      </div>
    );

  if (user.role !== "admin")
    return (
      <div className="max-w-2xl mx-auto p-4 text-center text-red-600 font-semibold">
        Unauthorized access.
      </div>
    );

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const payload = {
        ...formData,
        price: Number(formData.price),
        stock: Number(formData.stock),
        rating: Number(formData.rating),
      };

      await axios.post("/api/products", payload);
      router.push("/admin/products");
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to create product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-3xl font-extrabold mb-6 text-gray-900">
        Add New Product
      </h1>

      {error && (
        <div className="mb-4 rounded bg-red-100 text-red-800 px-4 py-2 font-medium">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {Object.keys(formData).map((field) => (
          <div key={field}>
            <Label htmlFor={field} className="capitalize">
              {field}
            </Label>
            <Input
              id={field}
              name={field}
              value={(formData as any)[field]}
              onChange={handleChange}
              required
              placeholder={`Enter ${field}`}
              type={
                ["price", "stock", "rating"].includes(field) ? "number" : "text"
              }
            />
          </div>
        ))}

        <div className="flex justify-end gap-4 mt-6">
          <Button
            type="button"
            variant="outline"
            onClick={() => router.push("/admin/products")}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            {loading ? "Saving..." : "Create Product"}
          </Button>
        </div>
      </form>
    </div>
  );
}
