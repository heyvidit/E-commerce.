import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { ObjectId } from "mongodb";

interface CartItem {
  _id: string;
  name?: string;
  price?: number;
  quantity: number;
}

interface Payment {
  method?: string;
  transactionId?: string | null;
  amount?: number;
  currency?: string;
  status?: string;
}

interface Order {
  _id: string;
  orderNumber?: string;
  customer?: {
    name?: string;
    email?: string;
  };
  shipping?: {
    addressLine1?: string;
    addressLine2?: string;
    city?: string;
    state?: string;
    postalCode?: string;
    country?: string;
  };
  items?: CartItem[];
  payment?: Payment;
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

function isValidObjectId(id: string) {
  return ObjectId.isValid(id);
}

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  const { id } = params;

  if (!isValidObjectId(id)) {
    return NextResponse.json({ message: "Invalid order ID" }, { status: 400 });
  }

  try {
    const client = await clientPromise;
    const db = client.db("shopify");

    const order = await db.collection("orders").findOne({ _id: new ObjectId(id) });

    if (!order) {
      return NextResponse.json({ message: "Order not found" }, { status: 404 });
    }

    const safeOrder: Order = {
      _id: order._id.toString(),
      orderNumber: order.orderNumber || "",
      customer: {
        name: order.customerName || "",
        email: order.email || "",
      },
      shipping: {
        addressLine1: order.address || "",
        addressLine2: order.addressLine2 || "",
        city: order.city || "",
        state: order.state || "",
        postalCode: order.postalCode || "",
        country: order.country || "",
      },
      items: order.items?.map((item: any) => ({
        _id: item._id?.toString() || item.productId || "",
        name: item.name || "",
        price: item.price ?? 0,
        quantity: item.quantity ?? 0,
      })) || [],
      payment: {
        method: order.payment?.method || "",
        transactionId: order.payment?.transactionId || null,
        amount: order.payment?.amount ?? 0,
        currency: order.payment?.currency || "INR",
        status: order.payment?.status || "",
      },
      subtotal: order.subtotal ?? 0,
      discount: order.discount ?? 0,
      tax: order.tax ?? 0,
      shippingFee: order.shippingFee ?? 0,
      total: order.total ?? 0,
      status: order.status || "",
      shippingStatus: order.shippingStatus || "",
      createdAt: order.createdAt ? new Date(order.createdAt).toISOString() : new Date().toISOString(),
      updatedAt: order.updatedAt ? new Date(order.updatedAt).toISOString() : new Date().toISOString(),
    };

    return NextResponse.json(safeOrder);
  } catch (err: unknown) {
    console.error("GET /orders/[id] error:", err instanceof Error ? err.message : err);
    return NextResponse.json({ message: "Failed to fetch order" }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const { id } = params;

  if (!isValidObjectId(id)) {
    return NextResponse.json({ message: "Invalid order ID" }, { status: 400 });
  }

  let body: { field?: string; value?: string };

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: "Invalid request body" }, { status: 400 });
  }

  const { field, value } = body;

  if (!field || !value) {
    return NextResponse.json({ message: "Missing field or value" }, { status: 400 });
  }

  if (!["status", "shippingStatus"].includes(field)) {
    return NextResponse.json({ message: "Invalid field for update" }, { status: 400 });
  }

  try {
    const client = await clientPromise;
    const db = client.db("shopify");

    const updateResult = await db.collection("orders").updateOne(
      { _id: new ObjectId(id) },
      { $set: { [field]: value, updatedAt: new Date() } }
    );

    if (updateResult.matchedCount === 0) {
      return NextResponse.json({ message: "Order not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Order updated successfully" });
  } catch (err: unknown) {
    console.error("PATCH /orders/[id] error:", err instanceof Error ? err.message : err);
    return NextResponse.json({ message: "Failed to update order" }, { status: 500 });
  }
}

// ===================== DELETE ROUTE =====================
export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const { id } = params;

  if (!isValidObjectId(id)) {
    return NextResponse.json({ message: "Invalid order ID" }, { status: 400 });
  }

  try {
    const client = await clientPromise;
    const db = client.db("shopify");

    const deleteResult = await db.collection("orders").deleteOne({ _id: new ObjectId(id) });

    if (deleteResult.deletedCount === 0) {
      return NextResponse.json({ message: "Order not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Order deleted successfully" }, { status: 200 });
  } catch (err: unknown) {
    console.error("DELETE /orders/[id] error:", err instanceof Error ? err.message : err);
    return NextResponse.json({ message: "Failed to delete order" }, { status: 500 });
  }
}
