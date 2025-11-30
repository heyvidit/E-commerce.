"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Package, ShoppingBag, Star, Users } from "lucide-react";
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

export default function AdminDashboard() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch stats
  const fetchStats = async () => {
    try {
      const res = await fetch("/api/admin/stats");
      if (!res.ok) throw new Error("Failed to fetch dashboard stats");
      const data = await res.json();
      setStats(data);
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
      else setError("Failed to load dashboard stats");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 10000); // refresh every 10 sec
    return () => clearInterval(interval);
  }, []);

  if (loading)
    return (
      <div className="max-w-7xl mx-auto p-6 lg:p-10 min-h-screen flex justify-center items-center text-lg font-medium text-gray-600 dark:text-gray-300 animate-pulse">
        Loading dashboard...
      </div>
    );

  if (error)
    return (
      <div className="max-w-7xl mx-auto p-6 lg:p-10 min-h-screen">
        <div className="mb-6 rounded-md bg-red-100 dark:bg-red-900/40 text-red-800 dark:text-red-300 px-4 py-3 font-medium shadow-sm">
          {error}
        </div>
      </div>
    );

  // Safe null checks
  const reviewsCount = stats?.reviewsCount || {};
  const ordersCount = stats?.ordersCount || {};
  const usersCount = stats?.usersCount || {};
  const productsCount = stats?.productsCount || {};

  // Chart Data
  const reviewsChartData = {
    labels: ["1 ⭐", "2 ⭐", "3 ⭐", "4 ⭐", "5 ⭐"],
    datasets: [
      {
        label: "Reviews",
        data: [
          reviewsCount[1] || 0,
          reviewsCount[2] || 0,
          reviewsCount[3] || 0,
          reviewsCount[4] || 0,
          reviewsCount[5] || 0,
        ],
        backgroundColor: "#facc15",
      },
    ],
  };

  const ordersChartData = {
    labels: Object.keys(ordersCount || {}),
    datasets: [
      {
        label: "Orders",
        data: Object.values(ordersCount || {}),
        backgroundColor: "#f59e0b",
      },
    ],
  };

  const reviewsChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: "top" as const },
      title: { display: true, text: "Review Ratings" },
    },
  };

  const ordersChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: "bottom" as const },
      title: { display: true, text: "Orders Overview" },
    },
  };

  return (
    <div className="max-w-7xl mx-auto p-6 lg:p-10 bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors duration-300">
      <h1 className="text-3xl font-extrabold text-gray-900 dark:text-gray-100 mb-8">
        Dashboard Overview
      </h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { icon: <Package size={20} />, title: "Products", value: stats?.totalProducts || 0, desc: "Total products in store", color: "text-amber-600 dark:text-yellow-400" },
          { icon: <ShoppingBag size={20} />, title: "Orders", value: stats?.totalOrders || 0, desc: "Total customer orders", color: "text-amber-600 dark:text-yellow-400" },
          { icon: <Users size={20} />, title: "Users", value: stats?.totalUsers || 0, desc: "Registered customers", color: "text-amber-600 dark:text-yellow-400" },
          { icon: <Star size={20} />, title: "Reviews", value: stats?.totalReviews || 0, desc: "Customer reviews", color: "text-amber-600 dark:text-yellow-400" },
        ].map((stat) => (
          <Card key={stat.title} className="border border-gray-200 dark:border-gray-700 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                {stat.icon} {stat.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
              <p className="text-sm text-gray-700 dark:text-gray-300">{stat.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Card className="border border-gray-200 dark:border-gray-700 shadow-sm">
          <CardHeader>
            <CardTitle>Review Ratings</CardTitle>
          </CardHeader>
          <CardContent style={{ height: 180 }}>
            <Bar data={reviewsChartData} options={reviewsChartOptions} height={180} />
          </CardContent>
        </Card>

        <Card className="border border-gray-200 dark:border-gray-700 shadow-sm">
          <CardHeader>
            <CardTitle>Orders Overview</CardTitle>
          </CardHeader>
          <CardContent style={{ height: 180 }}>
            <Pie data={ordersChartData} options={ordersChartOptions} height={180} />
          </CardContent>
        </Card>
      </div>

      {/* Latest Orders */}
      <Card className="border border-gray-200 dark:border-gray-700 shadow-sm">
        <CardHeader>
          <CardTitle className="text-gray-900 dark:text-gray-100">Latest Orders</CardTitle>
        </CardHeader>
        <CardContent>
          {stats?.latestOrders?.length === 0 ? (
            <p className="text-gray-700 dark:text-gray-300">No recent orders.</p>
          ) : (
            <div className="space-y-4">
              {stats.latestOrders.map((order: any, idx: number) => (
                <div
                  key={idx}
                  className="flex items-center justify-between border-b pb-3 border-gray-200 dark:border-gray-700"
                >
                  <span className="text-gray-700 dark:text-gray-300 font-medium">{order.orderNumber}</span>
                  <Link
                    href="/admin/orders"
                    className="text-amber-600 dark:text-yellow-400 text-sm hover:underline"
                  >
                    View
                  </Link>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <div className="text-center text-sm text-gray-700 dark:text-gray-300 pt-6">
        More analytics coming soon...
      </div>
    </div>
  );
}
