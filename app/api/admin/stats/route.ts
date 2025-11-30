import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("shopify");

    // Collections
    const productsCollection = db.collection("products");
    const ordersCollection = db.collection("orders");
    const usersCollection = db.collection("users");
    const reviewsCollection = db.collection("reviews");

    // Fetch stats
    const totalProducts = await productsCollection.countDocuments();
    const totalOrders = await ordersCollection.countDocuments();
    const totalUsers = await usersCollection.countDocuments();
    const totalReviews = await reviewsCollection.countDocuments();

    // Latest 5 orders
    const latestOrders = await ordersCollection
      .find()
      .sort({ createdAt: -1 })
      .limit(5)
      .toArray();

    const formattedOrders = latestOrders.map((order) => ({
      orderNumber: order.orderNumber,
      amount: order.total,
      createdAt: order.createdAt,
      status: order.status,
    }));

    // Reviews count by rating (1 to 5)
    const reviewsByRating = await reviewsCollection
      .aggregate([
        { $group: { _id: "$rating", count: { $sum: 1 } } },
      ])
      .toArray();

    // Transform to object with default 0 for missing ratings
    const reviewsCount: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    reviewsByRating.forEach((r) => {
      reviewsCount[r._id] = r.count;
    });

    return NextResponse.json({
      totalProducts,
      totalOrders,
      totalUsers,
      totalReviews,
      latestOrders: formattedOrders,
      reviewsCount, // <- added for charts
    });
  } catch (error) {
    console.error("Error fetching admin stats:", error);
    return NextResponse.json(
      { message: "Failed to fetch stats" },
      { status: 500 }
    );
  }
}
