import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

// Admin token
const ADMIN_TOKEN = process.env.NEXT_PUBLIC_ADMIN_TOKEN || "admin-secret";

export async function GET(req: Request) {
  try {
    const token = req.headers.get("x-admin-token");
    if (token !== ADMIN_TOKEN) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const client = await clientPromise;
    const db = client.db();

    const reviews = await db
      .collection("reviews")
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    const sanitizedReviews = reviews.map((r) => ({
      ...r,
      _id: r._id.toString(),
      approved: true, // since we removed approval logic
    }));

    return NextResponse.json(sanitizedReviews, { status: 200 });
  } catch (error) {
    console.error("GET /api/admin/reviews error:", error);
    return NextResponse.json(
      { message: "Failed to fetch reviews" },
      { status: 500 }
    );
  }
}
