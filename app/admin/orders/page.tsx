// app/admin/orders/page.tsx
import { cookies } from "next/headers";
import OrdersTable from "./OrdersTable";

interface Order {
  _id: string;
  orderNumber?: string;
  customer?: {
    name?: string;
    email?: string;
  };
  shippingStatus?: string;
  total?: number;
  payment?: {
    method?: string;
    status?: string;
  };
  status?: string;
  createdAt?: string;
}

// Server-side fetching
async function fetchOrders(): Promise<Order[]> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

  const cookieStore = await cookies();
  const cookieHeader = cookieStore.get("next-auth.session-token")?.value || "";

  const res = await fetch(`${baseUrl}/api/orders`, {
    cache: "no-store",
    headers: { cookie: cookieHeader },
  });

  if (!res.ok) throw new Error("Failed to fetch orders");

  const data: Order[] = await res.json();
  return data.sort(
    (a, b) =>
      new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
  );
}

export default async function AdminOrdersPage() {
  let orders: Order[] = [];
  let error: string | null = null;

  try {
    orders = await fetchOrders();
  } catch (err: unknown) {
    if (err instanceof Error) error = err.message;
    else error = "Failed to fetch orders";
  }

  return (
    <div className="max-w-7xl mx-auto p-6 lg:p-10 transition-colors duration-300 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-gray-100">
          Orders
        </h1>
      </div>

      {error && (
        <div className="mb-6 rounded-md bg-red-100 dark:bg-red-900/40 text-red-800 dark:text-red-300 px-4 py-3 font-medium shadow-sm">
          {error}
        </div>
      )}

      {/* Search bar and filters styled like Reviews page */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Search orders by customer or order number"
          className="p-3 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <select
          className="p-3 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
          <option value="shipped">Shipped</option>
        </select>
      </div>

      <OrdersTable initialOrders={orders} />
    </div>
  );
}
