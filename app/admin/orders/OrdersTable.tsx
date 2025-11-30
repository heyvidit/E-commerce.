"use client";

import { useState } from "react";
import Link from "next/link";

interface Order {
  _id: string;
  orderNumber?: string;
  customer?: { name?: string; email?: string };
  shippingStatus?: string;
  total?: number;
  payment?: { method?: string; status?: string };
  status?: string;
  createdAt?: string;
}

interface OrdersTableProps {
  initialOrders: Order[];
}

export default function OrdersTable({ initialOrders }: OrdersTableProps) {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [showModal, setShowModal] = useState<{ open: boolean; id?: string }>({ open: false });
  const [toast, setToast] = useState<{ message: string; show: boolean }>({ message: "", show: false });

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try {
      const res = await fetch(`/api/orders/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Failed to delete order");

      setOrders((prev) => prev.filter((o) => o._id !== id));
      setToast({ message: "Order deleted successfully", show: true });

      setTimeout(() => setToast({ message: "", show: false }), 4000);
    } catch (err) {
      setToast({ message: "Error deleting order. Please try again.", show: true });
      setTimeout(() => setToast({ message: "", show: false }), 4000);
    } finally {
      setDeletingId(null);
      setShowModal({ open: false });
    }
  };

  return (
    <>
      {/* Toast */}
      {toast.show && (
        <div className="fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded shadow-lg z-50">
          {toast.message}
        </div>
      )}

      {/* Orders Table */}
      {orders.length === 0 ? (
        <div className="text-center py-10 text-gray-600 dark:text-gray-400 text-lg font-medium">
          No orders found.
        </div>
      ) : (
        <div className="overflow-x-auto bg-white dark:bg-gray-800/70 backdrop-blur-sm shadow-lg rounded-lg border border-gray-200 dark:border-gray-700">
          <table className="w-full text-sm text-left text-gray-800 dark:text-gray-200">
            <thead className="bg-gray-100 dark:bg-gray-800/90 text-gray-700 dark:text-gray-300 uppercase text-xs font-semibold border-b border-gray-200 dark:border-gray-700">
              <tr>
                {[
                  "Order ID",
                  "Order Name",
                  "Customer",
                  "Total",
                  "Payment",
                  "Status",
                  "Shipping",
                  "Created At",
                  "Actions",
                ].map((header) => (
                  <th key={header} className="px-5 py-3 whitespace-nowrap">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {orders.map((order, idx) => (
                <tr
                  key={order._id}
                  className={`transition-colors duration-200 hover:bg-gray-50 dark:hover:bg-gray-700/50 ${
                    idx % 2 === 0
                      ? "bg-white dark:bg-gray-800/60"
                      : "bg-gray-50 dark:bg-gray-800/40"
                  }`}
                >
                  <td className="px-5 py-3 font-medium text-gray-900 dark:text-gray-100">{order._id}</td>
                  <td className="px-5 py-3 font-medium text-gray-900 dark:text-gray-100">{order.orderNumber || "—"}</td>
                  <td className="px-5 py-3">
                    <div className="flex flex-col">
                      <span>{order.customer?.name || "N/A"}</span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">{order.customer?.email || "N/A"}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 font-semibold text-green-600 dark:text-green-400">
                    ₹{order.total?.toLocaleString("en-IN", { minimumFractionDigits: 2 }) ?? "0.00"}
                  </td>
                  <td className="px-5 py-3 text-sm">
                    {order.payment?.method || "N/A"}{" "}
                    <span
                      className={`ml-1 px-2 py-0.5 rounded text-xs font-medium ${
                        order.payment?.status === "paid"
                          ? "bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300"
                          : "bg-yellow-100 dark:bg-yellow-900/40 text-yellow-700 dark:text-yellow-300"
                      }`}
                    >
                      {order.payment?.status || "N/A"}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <span
                      className={`px-2 py-0.5 rounded text-xs font-medium ${
                        order.status === "completed"
                          ? "bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300"
                          : order.status === "pending"
                          ? "bg-yellow-100 dark:bg-yellow-900/40 text-yellow-700 dark:text-yellow-300"
                          : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
                      }`}
                    >
                      {order.status || "N/A"}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <span
                      className={`px-2 py-0.5 rounded text-xs font-medium ${
                        order.shippingStatus === "shipped"
                          ? "bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300"
                          : order.shippingStatus === "delivered"
                          ? "bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300"
                          : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
                      }`}
                    >
                      {order.shippingStatus || "N/A"}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-sm text-gray-600 dark:text-gray-400">
                    {order.createdAt ? new Date(order.createdAt).toLocaleString() : "N/A"}
                  </td>
                  <td className="px-5 py-3 flex items-center gap-2">
                    <Link
                      href={`/admin/orders/${order._id}`}
                      className="text-blue-600 dark:text-blue-400 hover:underline hover:text-blue-800 dark:hover:text-blue-300 transition"
                    >
                      View
                    </Link>
                    <button
                      disabled={deletingId === order._id}
                      onClick={() => setShowModal({ open: true, id: order._id })}
                      className="px-2 py-1 text-xs bg-red-500 hover:bg-red-600 disabled:bg-red-300 text-white rounded transition"
                    >
                      {deletingId === order._id ? "Deleting..." : "Delete"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Confirmation Modal */}
      {showModal.open && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/40">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg w-80 text-center">
            <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">Confirm Deletion</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-6">Are you sure you want to delete this order?</p>
            <div className="flex justify-around">
              <button
                onClick={() => setShowModal({ open: false })}
                className="px-4 py-2 bg-gray-300 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded hover:bg-gray-400 dark:hover:bg-gray-600 transition"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(showModal.id!)}
                disabled={deletingId === showModal.id}
                className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded disabled:bg-red-300 transition"
              >
                {deletingId === showModal.id ? "Deleting..." : "Yes, I'm sure"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
