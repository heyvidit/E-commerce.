// app/api/products/route.ts
import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

interface Product {
  title: string;
  price: number;
  thumbnail: string;
  description: string;
  stock: number;
  rating: number;
  category: string;
  brand: string;
}

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("shopify"); // your DB name

    const products = await db
      .collection<Product>("products")
      .find()
      .toArray();

    return NextResponse.json(products);
  } catch (err) {
    return NextResponse.json({ message: "Failed to fetch products" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();

    // Validate schema
    const requiredFields: (keyof Product)[] = [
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

    const client = await clientPromise;
    const db = client.db("shopify");

    const result = await db.collection("products").insertOne(data);

    return NextResponse.json({
      message: "Product created successfully",
      productId: result.insertedId,
    });
  } catch (err) {
    return NextResponse.json({ message: "Failed to create product" }, { status: 500 });
  }
}
