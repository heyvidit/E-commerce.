// File: /app/api/reviews/route.ts
import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

// GET /api/reviews?productId=123
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const productId = searchParams.get("productId");

    if (!productId) return NextResponse.json([], { status: 200 });

    const client = await clientPromise;
    const db = client.db();

    const reviews = await db
      .collection("reviews")
      .find({ productId })
      .sort({ createdAt: -1 })
      .toArray();

    const sanitizedReviews = reviews.map((r) => ({
      ...r,
      _id: r._id.toString(),
    }));

    return NextResponse.json(sanitizedReviews, { status: 200 });
  } catch (error) {
    console.error("GET /api/reviews error:", error);
    return NextResponse.json({ message: "Failed to fetch reviews" }, { status: 500 });
  }
}

// POST /api/reviews
export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (
      !body.productId ||
      !body.name ||
      !body.comment ||
      typeof body.rating !== "number" ||
      body.rating < 1 ||
      body.rating > 5
    ) {
      return NextResponse.json({ message: "Invalid review data" }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db();

    const review = {
      productId: body.productId,
      name: body.name.trim(),
      comment: body.comment.trim(),
      rating: body.rating,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await db.collection("reviews").insertOne(review);

    const reviewWithId = { ...review, _id: result.insertedId.toString() };

    return NextResponse.json(reviewWithId, { status: 201 });
  } catch (error) {
    console.error("POST /api/reviews error:", error);
    return NextResponse.json({ message: "Failed to submit review" }, { status: 500 });
  }
}
