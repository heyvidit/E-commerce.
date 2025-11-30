"use client";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import { useAuth } from "@/app/context/AuthContext";

interface Order {
  _id: string;
  orderNumber?: string;
  customer?: { name?: string; email?: string };
  shipping?: {
    addressLine1?: string;
    addressLine2?: string;
    city?: string;
    state?: string;
    postalCode?: string;
    country?: string;
  };
  items?: { _id: string; name?: string; price?: number; quantity?: number }[];
  payment?: { method?: string; status?: string };
  subtotal?: number;
  discount?: number;
  tax?: number;
  shippingFee?: number;
  total?: number;
  status?: string;
  shippingStatus?: string;
  createdAt?: string;
  updatedAt?: string;
}

export default function OrderPage() {
  const { user, loading: loadingAuth } = useAuth();
  const { id } = useParams();
  const router = useRouter();

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    if (!user || user.role !== "admin") return;

    const fetchOrder = async () => {
      try {
        const { data } = await axios.get(`/api/orders/${id}`);
        setOrder(data);
      } catch (err: unknown) {
        if (axios.isAxiosError(err)) {
          setError(err.response?.data?.message || "Failed to fetch order");
        } else if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("Failed to fetch order");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id, user]);

  const updateStatus = async (field: "shippingStatus" | "status", value: string) => {
    try {
      setUpdating(true);
      await axios.patch(`/api/orders/${id}`, { field, value });
      setOrder((prev) => (prev ? { ...prev, [field]: value } : prev));
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        alert(err.response?.data?.message || "Failed to update");
      } else if (err instanceof Error) {
        alert(err.message);
      } else {
        alert("Failed to update");
      }
    } finally {
      setUpdating(false);
    }
  };

  if (loadingAuth || loading)
    return (
      <div className="flex justify-center items-center h-64 text-gray-600 dark:text-gray-400 animate-pulse">
        Loading order...
      </div>
    );

  if (!user)
    return (
      <div className="p-8 text-center text-red-600 dark:text-red-400 font-semibold">
        Please log in
      </div>
    );

  if (user.role !== "admin")
    return (
      <div className="p-8 text-center text-red-600 dark:text-red-400 font-semibold">
        Unauthorized
      </div>
    );

  if (!order)
    return (
      <div className="p-8 text-center text-red-600 dark:text-red-400 font-semibold">
        {error || "Order not found"}
      </div>
    );

  return (
    <div className="max-w-5xl mx-auto p-6 md:p-10 text-gray-800 dark:text-gray-200 transition-colors duration-300 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-gray-100">
          Order Details
        </h1>
        <button
          onClick={() => router.back()}
          className="text-blue-600 dark:text-blue-400 hover:underline text-sm"
        >
          ← Back
        </button>
      </div>

      {/* Order Info */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="p-5 rounded-lg bg-white dark:bg-gray-800/70 shadow-md border border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">
            Order Info
          </h2>
          <div className="space-y-2 text-sm">
            <p><strong>Order Number:</strong> {order.orderNumber}</p>
            <p><strong>Created At:</strong> {new Date(order.createdAt || "").toLocaleString()}</p>
            <p><strong>Total:</strong> ₹{order.total?.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</p>
            <p>
              <strong>Payment:</strong> {order.payment?.method}{" "}
              <span
                className={`ml-2 px-2 py-0.5 rounded text-xs ${
                  order.payment?.status === "paid"
                    ? "bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300"
                    : "bg-yellow-100 dark:bg-yellow-900/40 text-yellow-700 dark:text-yellow-300"
                }`}
              >
                {order.payment?.status}
              </span>
            </p>

            <p>
              <strong>Order Status:</strong>{" "}
              <select
                value={order.status}
                onChange={(e) => updateStatus("status", e.target.value)}
                disabled={updating}
                className="ml-2 border border-gray-300 dark:border-gray-700 rounded px-2 py-1 text-sm bg-transparent focus:ring-2 focus:ring-blue-500"
              >
                <option value="pending">Pending</option>
                <option value="paid">Paid</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </p>
            <p>
              <strong>Shipping Status:</strong>{" "}
              <select
                value={order.shippingStatus}
                onChange={(e) => updateStatus("shippingStatus", e.target.value)}
                disabled={updating}
                className="ml-2 border border-gray-300 dark:border-gray-700 rounded px-2 py-1 text-sm bg-transparent focus:ring-2 focus:ring-blue-500"
              >
                <option value="processing">Processing</option>
                <option value="shipped">Shipped</option>
                <option value="delivered">Delivered</option>
              </select>
            </p>
          </div>
        </div>

        {/* Customer Info */}
        <div className="p-5 rounded-lg bg-white dark:bg-gray-800/70 shadow-md border border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">
            Customer Info
          </h2>
          <p><strong>Name:</strong> {order.customer?.name}</p>
          <p><strong>Email:</strong> {order.customer?.email}</p>
        </div>
      </div>

      {/* Shipping Address */}
      <div className="p-5 rounded-lg bg-white dark:bg-gray-800/70 shadow-md border border-gray-200 dark:border-gray-700 mb-8">
        <h2 className="text-lg font-semibold mb-3 text-gray-900 dark:text-gray-100">
          Shipping Address
        </h2>
        <p>{order.shipping?.addressLine1}</p>
        {order.shipping?.addressLine2 && <p>{order.shipping.addressLine2}</p>}
        <p>
          {order.shipping?.city}, {order.shipping?.state} {order.shipping?.postalCode}
        </p>
        <p>{order.shipping?.country}</p>
      </div>

      {/* Items Table */}
      <div className="p-5 rounded-lg bg-white dark:bg-gray-800/70 shadow-md border border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-semibold mb-3 text-gray-900 dark:text-gray-100">
          Items
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead className="bg-gray-100 dark:bg-gray-800/80 text-gray-700 dark:text-gray-300">
              <tr>
                <th className="px-4 py-2 text-left">Name</th>
                <th className="px-4 py-2 text-left">Price</th>
                <th className="px-4 py-2 text-left">Quantity</th>
                <th className="px-4 py-2 text-left">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {order.items?.map((item) => (
                <tr
                  key={item._id}
                  className="border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition"
                >
                  <td className="px-4 py-2">{item.name}</td>
                  <td className="px-4 py-2">
                    ₹{item.price?.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                  </td>
                  <td className="px-4 py-2">{item.quantity}</td>
                  <td className="px-4 py-2 font-medium text-green-600 dark:text-green-400">
                    ₹
                    {((item.price || 0) * (item.quantity || 0)).toLocaleString("en-IN", {
                      minimumFractionDigits: 2,
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
