// app/api/products/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { ObjectId } from "mongodb";

// Helper: check if a string is a valid MongoDB ObjectId
function isValidObjectId(id: string) {
  return ObjectId.isValid(id) && new ObjectId(id).toString() === id;
}

// GET /api/products/:id — fetch single product
export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const id = params?.id;

  if (!id || !isValidObjectId(id)) {
    return NextResponse.json({ message: "Invalid product ID" }, { status: 400 });
  }

  try {
    const client = await clientPromise;
    const db = client.db("shopify");

    const product = await db
      .collection("products")
      .findOne({ _id: new ObjectId(id) });

    if (!product) {
      return NextResponse.json({ message: "Product not found" }, { status: 404 });
    }

    return NextResponse.json(product);
  } catch (err) {
    console.error("GET product error:", err);
    return NextResponse.json({ message: "Failed to fetch product" }, { status: 500 });
  }
}

// PUT /api/products/:id — update product
export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const id = params?.id;

  if (!id || !isValidObjectId(id)) {
    return NextResponse.json({ message: "Invalid product ID" }, { status: 400 });
  }

  try {
    const data: Record<string, any> = await req.json();
    delete data._id; // never allow updating _id

    // Validate required fields
    const requiredFields = ["title", "price", "thumbnail"];
    for (const field of requiredFields) {
      if (!data[field]) {
        return NextResponse.json({ message: `${field} is required` }, { status: 400 });
      }
    }

    // Convert numeric fields safely
    ["price", "stock", "rating"].forEach((key) => {
      if (data[key] !== undefined) {
        const value = Number(data[key]);
        if (isNaN(value)) throw new Error(`${key} must be a number`);
        data[key] = value;
      }
    });

    const client = await clientPromise;
    const db = client.db("shopify");

    const result = await db
      .collection("products")
      .updateOne({ _id: new ObjectId(id) }, { $set: data });

    if (result.matchedCount === 0) {
      return NextResponse.json({ message: "Product not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Product updated successfully" });
  } catch (err: any) {
    console.error("PUT product error:", err.message || err);
    return NextResponse.json({ message: err.message || "Failed to update product" }, { status: 500 });
  }
}

// DELETE /api/products/:id — delete product
export async function DELETE(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const id = params?.id;

  if (!id || !isValidObjectId(id)) {
    return NextResponse.json({ message: "Invalid product ID" }, { status: 400 });
  }

  try {
    const client = await clientPromise;
    const db = client.db("shopify");

    const result = await db
      .collection("products")
      .deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0) {
      return NextResponse.json({ message: "Product not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Product deleted successfully" });
  } catch (err) {
    console.error("DELETE product error:", err);
    return NextResponse.json({ message: "Failed to delete product" }, { status: 500 });
  }
}
