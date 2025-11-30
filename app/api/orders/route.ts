// app/api/orders/route.ts
import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

// --------------------
// Types
// --------------------
interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  thumbnail?: string;
}

interface OrderRequest {
  cartItems: CartItem[];
  customerName: string;
  email: string;
  phone?: string;
  address: string;
  total: number;
  paymentMethod: "razorpay" | "stripe" | "cod";
  transactionId: string;
}

// --------------------
// Helpers
// --------------------
const generateOrderNumber = () => {
  return `ORD-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
};

// --------------------
// POST Route
// --------------------
export async function POST(req: NextRequest) {
  try {
    const data: OrderRequest = await req.json();

    // --- Validation ---
    if (!data.cartItems?.length) return NextResponse.json({ message: "Cart is empty" }, { status: 400 });
    if (!data.customerName || !data.email || !data.address || !data.total || !data.paymentMethod || !data.transactionId) {
      return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
    }

    for (const item of data.cartItems) {
      if (!item.productId || !item.name || typeof item.price !== "number" || typeof item.quantity !== "number") {
        return NextResponse.json({ message: "Invalid cart item format" }, { status: 400 });
      }
    }

    // --- Construct Order ---
    const now = new Date();
    const orderNumber = generateOrderNumber();
    const order = {
      orderNumber,
      customerName: data.customerName,
      email: data.email,
      phone: data.phone || "",
      address: data.address,
      items: data.cartItems,
      payment: {
        method: data.paymentMethod,
        transactionId: data.transactionId,
        amount: data.total,
        currency: "INR",
        status: data.paymentMethod === "cod" ? "pending" : "captured",
      },
      total: data.total,
      status: data.paymentMethod === "cod" ? "pending" : "paid",
      shippingStatus: "processing",
      createdAt: now,
      updatedAt: now,
    };

    // --- Save to DB ---
    const client = await clientPromise;
    const db = client.db("shopify");
    const result = await db.collection("orders").insertOne(order);

    return NextResponse.json({
      message: "Order placed successfully",
      orderId: result.insertedId.toString(),
      orderNumber,
    });
  } catch (err: unknown) {
    console.error("POST /orders error:", err instanceof Error ? err.message : err);
    return NextResponse.json({ message: "Failed to place order" }, { status: 500 });
  }
}

// --------------------
// GET Route
// --------------------
export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("shopify");
    const orders = await db.collection("orders").find().sort({ createdAt: -1 }).toArray();

    // Convert _id to string
    const serializedOrders = orders.map((o) => ({ ...o, _id: o._id.toString() }));

    return NextResponse.json(serializedOrders);
  } catch (err) {
    console.error("GET /orders error:", err);
    return NextResponse.json({ message: "Failed to fetch orders" }, { status: 500 });
  }
}
