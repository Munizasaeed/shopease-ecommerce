import { NextResponse } from "next/server";
import clientPromise from "../../../../lib/mongodb";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("ecommerce");

    await db.command({ ping: 1 });

    return NextResponse.json({
      success: true,
      message: "MongoDB Connected Successfully!",
      database: db.databaseName,
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      message: "Connection Failed",
      error: error instanceof Error ? error.message : "Unknown Error",
    });
  }
}