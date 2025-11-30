// app/api/products/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { ObjectId } from "mongodb";

// Helper to check valid ObjectId
function isValidObjectId(id: string) {
  return ObjectId.isValid(id) && new ObjectId(id).toString() === id;
}

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id } = params;

  if (!isValidObjectId(id)) {
    return NextResponse.json({ message: "Invalid product ID" }, { status: 400 });
  }

  try {
    const client = await clientPromise;
    const db = client.db("shopify");

    const product = await db.collection("products").findOne({ _id: new ObjectId(id) });

    if (!product) {
      return NextResponse.json({ message: "Product not found" }, { status: 404 });
    }

    // Convert _id to string for frontend
    return NextResponse.json({ ...product, _id: product._id.toString() });
  } catch (err) {
    console.error("GET /api/products/[id] error:", err);
    return NextResponse.json({ message: "Failed to fetch product" }, { status: 500 });
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id } = params;

  if (!isValidObjectId(id)) {
    return NextResponse.json({ message: "Invalid product ID" }, { status: 400 });
  }

  try {
    const data = await req.json();

    // Remove _id if present to avoid MongoDB immutable field error
    if ("_id" in data) delete data._id;

    // Validate required fields
    const requiredFields = [
      "title",
      "price",
      "thumbnail",
      "description",
      "stock",
      "rating",
      "category",
      "brand",
    ];
    for (const field of requiredFields) {
      if (!(field in data)) {
        return NextResponse.json({ message: `${field} is required` }, { status: 400 });
      }
    }

    // Cast numeric fields
    data.price = Number(data.price);
    data.stock = Number(data.stock);
    data.rating = Number(data.rating);

    const client = await clientPromise;
    const db = client.db("shopify");

    const result = await db
      .collection("products")
      .updateOne({ _id: new ObjectId(id) }, { $set: data });

    if (result.matchedCount === 0) {
      return NextResponse.json({ message: "Product not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Product updated successfully" });
  } catch (err) {
    console.error("PUT /api/products/[id] error:", err);
    return NextResponse.json({ message: "Failed to update product" }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id } = params;

  if (!isValidObjectId(id)) {
    return NextResponse.json({ message: "Invalid product ID" }, { status: 400 });
  }

  try {
    const client = await clientPromise;
    const db = client.db("shopify");

    const result = await db.collection("products").deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return NextResponse.json({ message: "Product not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Product deleted successfully" });
  } catch (err) {
    console.error("DELETE /api/products/[id] error:", err);
    return NextResponse.json({ message: "Failed to delete product" }, { status: 500 });
  }
}
