"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";

type Review = {
  _id: string;
  productId: string;
  name: string;
  comment: string;
  rating: number;
  createdAt: string;
};

type Toast = {
  id: number;
  message: string;
};

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterRating, setFilterRating] = useState<number | "">("");
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedReviewId, setSelectedReviewId] = useState<string | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const ADMIN_TOKEN = process.env.NEXT_PUBLIC_ADMIN_TOKEN || "admin-secret";

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get("/api/admin/reviews", {
        headers: { "x-admin-token": ADMIN_TOKEN },
      });
      setReviews(data);
    } catch (err) {
      console.error("Failed to fetch reviews", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!selectedReviewId) return;
    try {
      await axios.delete(`/api/reviews/${selectedReviewId}`, {
        headers: { "x-admin-token": ADMIN_TOKEN },
      });
      setReviews((prev) => prev.filter((r) => r._id !== selectedReviewId));
      setDeleteModalOpen(false);
      showToast("Review deleted successfully");
    } catch (err) {
      console.error("Failed to delete review", err);
    }
  };

  const showToast = (message: string) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const filteredReviews = reviews.filter((review) => {
    const matchesSearch =
      review.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      review.comment.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesRating =
      filterRating === "" || review.rating === filterRating;

    return matchesSearch && matchesRating;
  });

  if (loading)
    return (
      <div className="max-w-7xl mx-auto p-6 lg:p-10 min-h-screen bg-gray-50 dark:bg-gray-900">
        <p className="text-gray-700 dark:text-gray-200">Loading reviews...</p>
      </div>
    );

  return (
    <div className="max-w-7xl mx-auto p-6 lg:p-10 transition-colors duration-300 bg-gray-50 dark:bg-gray-900 min-h-screen relative">
      {/* Toast notifications */}
      <div className="fixed top-4 right-4 space-y-2 z-50">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="px-4 py-2 bg-green-600 text-white rounded shadow-md animate-slide-in"
          >
            {toast.message}
          </div>
        ))}
      </div>

      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-gray-100">
          Manage Reviews
        </h1>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Search by name or comment"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="p-3 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <select
          value={filterRating}
          onChange={(e) =>
            setFilterRating(e.target.value === "" ? "" : Number(e.target.value))
          }
          className="p-3 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="">All Ratings</option>
          {[5, 4, 3, 2, 1].map((rating) => (
            <option key={rating} value={rating}>
              {rating} ⭐
            </option>
          ))}
        </select>
      </div>

      {filteredReviews.length === 0 ? (
        <p className="text-gray-700 dark:text-gray-200">No reviews found.</p>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-gray-300 dark:border-gray-700 shadow-sm">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-100 dark:bg-gray-800">
              <tr>
                <th className="p-3 text-left text-gray-700 dark:text-gray-200">Name</th>
                <th className="p-3 text-left text-gray-700 dark:text-gray-200">Comment</th>
                <th className="p-3 text-left text-gray-700 dark:text-gray-200">Rating</th>
                <th className="p-3 text-left text-gray-700 dark:text-gray-200">Product ID</th>
                <th className="p-3 text-right text-gray-700 dark:text-gray-200">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
              {filteredReviews.map((review) => (
                <tr key={review._id}>
                  <td className="p-3 text-gray-900 dark:text-gray-100">{review.name}</td>
                  <td className="p-3 text-gray-900 dark:text-gray-100">{review.comment}</td>
                  <td className="p-3 text-gray-900 dark:text-gray-100">{review.rating} ⭐</td>
                  <td className="p-3 text-gray-900 dark:text-gray-100">{review.productId}</td>
                  <td className="p-3 text-right">
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => {
                        setSelectedReviewId(review._id);
                        setDeleteModalOpen(true);
                      }}
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Delete Confirmation Modal */}
{deleteModalOpen && (
  <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/20 backdrop-blur-sm">
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 max-w-sm w-full">
      <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
        Confirm Deletion
      </h2>
      <p className="text-gray-700 dark:text-gray-200 mb-6">
        Are you sure you want to delete this review? This action cannot be undone.
      </p>
      <div className="flex justify-end gap-3">
        <Button
          onClick={() => setDeleteModalOpen(false)}
          className="bg-gray-300 dark:bg-gray-700 text-gray-900 dark:text-gray-100 hover:bg-gray-400 dark:hover:bg-gray-600"
        >
          Cancel
        </Button>
        <Button
          variant="destructive"
          onClick={handleDelete}
        >
          Delete
        </Button>
      </div>
    </div>
  </div>
)}

    </div>
  );
}
