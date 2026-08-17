import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function DELETE(request) {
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

    const result = await collection.deleteOne({
      username: username,
    });

    if (result.deletedCount === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Profile not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Profile deleted successfully",
    });

  } catch (error) {
    console.error("DELETE ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      { status: 500 }
    );
  }
}