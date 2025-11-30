// app/api/cart/route.ts
import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

const dbName = "shopify";
const collectionName = "cart";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db(dbName);
    const cartItems = await db.collection(collectionName).find({}).toArray();
    return NextResponse.json(cartItems);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch cart items" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const client = await clientPromise;
    const db = client.db(dbName);
    const newItem = await request.json();

    const existingItem = await db.collection(collectionName).findOne({ id: newItem.id });

    if (existingItem) {
      await db.collection(collectionName).updateOne(
        { id: newItem.id },
        { $inc: { quantity: newItem.quantity || 1 } }
      );
    } else {
      if (!newItem.quantity) newItem.quantity = 1;
      await db.collection(collectionName).insertOne(newItem);
    }

    return NextResponse.json({ message: "Item added/updated in cart" });
  } catch (error) {
    return NextResponse.json({ error: "Failed to add item to cart" }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const client = await clientPromise;
    const db = client.db(dbName);
    const { id, quantity } = await request.json();

    if (!id || typeof quantity !== "number" || quantity < 1) {
      return NextResponse.json({ error: "Invalid request data" }, { status: 400 });
    }

    const result = await db.collection(collectionName).updateOne(
      { id },
      { $set: { quantity } }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json({ error: "Item not found in cart" }, { status: 404 });
    }

    return NextResponse.json({ message: "Cart item quantity updated" });
  } catch (error) {
    return NextResponse.json({ error: "Failed to update cart item" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const client = await clientPromise;
    const db = client.db(dbName);
    const { id } = await request.json();

    if (!id) {
      return NextResponse.json({ error: "Invalid request data" }, { status: 400 });
    }

    const result = await db.collection(collectionName).deleteOne({ id });

    if (result.deletedCount === 0) {
      return NextResponse.json({ error: "Item not found in cart" }, { status: 404 });
    }

    return NextResponse.json({ message: "Item removed from cart" });
  } catch (error) {
    return NextResponse.json({ error: "Failed to remove item from cart" }, { status: 500 });
  }
}
