// File: /app/api/reviews/[id]/route.ts
import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { ObjectId } from "mongodb";

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    if (!id) return NextResponse.json({ message: "Missing review ID" }, { status: 400 });

    const client = await clientPromise;
    const db = client.db();

    const result = await db.collection("reviews").deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount === 0)
      return NextResponse.json({ message: "Review not found" }, { status: 404 });

    return NextResponse.json({ message: "Review deleted successfully" }, { status: 200 });
  } catch (error) {
    console.error("DELETE /api/reviews error:", error);
    return NextResponse.json({ message: "Failed to delete review" }, { status: 500 });
  }
}
