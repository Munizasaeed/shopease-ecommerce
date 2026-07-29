import { NextResponse } from "next/server";
import clientPromise from "../../../../lib/mongodb";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("ecommerce");

    const result = await db.collection("products").insertMany([
      {
        title: "iPhone 15 Pro",
        price: 350000,
        category: "Mobile",
        stock: 10,
        image: "https://example.com/iphone15pro.jpg",
        createdAt: new Date(),
      },
      {
        title: "Samsung Galaxy S24",
        price: 310000,
        category: "Mobile",
        stock: 8,
        image: "https://example.com/s24.jpg",
        createdAt: new Date(),
      },
      {
        title: "MacBook Air M3",
        price: 420000,
        category: "Laptop",
        stock: 5,
        image: "https://example.com/macbookairm3.jpg",
        createdAt: new Date(),
      },
      {
        title: "Sony WH-1000XM5",
        price: 95000,
        category: "Headphones",
        stock: 20,
        image: "https://example.com/sonyxm5.jpg",
        createdAt: new Date(),
      },
      {
        title: "Apple Watch Series 10",
        price: 145000,
        category: "Smart Watch",
        stock: 12,
        image: "https://example.com/applewatch10.jpg",
        createdAt: new Date(),
      }
    ]);

    return NextResponse.json({
      success: true,
      insertedCount: result.insertedCount,
      insertedIds: result.insertedIds,
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : "Unknown Error",
    });
  }
}