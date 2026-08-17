import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function PUT(request) {
  try {
    const data = await request.json();

    const originalUsername = data.originalUsername
      ?.trim()
      .toLowerCase();

    if (!originalUsername) {
      return NextResponse.json(
        {
          success: false,
          message: "Original username is required",
        },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db("linktree");

    const collection = db.collection("profiles");

    const result = await collection.updateOne(
      {
        username: originalUsername,
      },
      {
        $set: {
          fullname: data.fullname,
          bio: data.bio,
          profilepic: data.profilepic,
          instagram: data.instagram,
          youtube: data.youtube,
          github: data.github,
          linkedin: data.linkedin,
          website: data.website,
        },
      }
    );

    if (result.matchedCount === 0) {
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
      message: "Profile updated successfully",
    });

  } catch (error) {
    console.error("UPDATE ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      { status: 500 }
    );
  }
}