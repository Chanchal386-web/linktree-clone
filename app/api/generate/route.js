import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function POST(request) {
  try {
    const data = await request.json();

    const username = data.username?.trim().toLowerCase();

    if (!username) {
      return NextResponse.json(
        {
          success: false,
          message: "Username is required",
        },
        { status: 400 }
      );
    }

    const client = await clientPromise;

    const db = client.db("linktree");

    const collection = db.collection("profiles");

    // Check username already exists
    const existingProfile = await collection.findOne({
      username: username,
    });

    if (existingProfile) {
      return NextResponse.json(
        {
          success: false,
          message: "Username already exists",
        },
        { status: 409 }
      );
    }

    // Save profile
    const result = await collection.insertOne({
      ...data,
      username: username,
    });

    return NextResponse.json({
      success: true,
      message: "Profile created successfully",
      id: result.insertedId,
    });

  } catch (error) {
    console.error("MONGODB ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      { status: 500 }
    );
  }
}

