import { usersTable } from "@/config/schema";
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/config/db";
import { eq } from "drizzle-orm";
import jwt, { JwtPayload } from "jsonwebtoken";

export async function POST(req: NextRequest) {
  try {
    // 1. Validate JWT secret
    const secret = process.env.JWT_SECRET;

    if (!secret) {
      console.error("JWT_SECRET is not configured");

      return NextResponse.json(
        { error: "Server authentication configuration error" },
        { status: 500 },
      );
    }

    // 2. Get token from cookie
    const token = req.cookies.get("token")?.value;

    if (!token) {
      return NextResponse.json(
        { error: "Unauthorized. Please sign in." },
        { status: 401 },
      );
    }

    // 3. Verify JWT
    let payload: string | JwtPayload;

    try {
      payload = jwt.verify(token, secret);
    } catch {
      return NextResponse.json(
        { error: "Invalid or expired token" },
        { status: 401 },
      );
    }

    // 4. Validate payload
    if (
      typeof payload === "string" ||
      typeof payload.email !== "string" ||
      !payload.email
    ) {
      return NextResponse.json(
        { error: "Invalid authentication token" },
        { status: 401 },
      );
    }

    const email = payload.email;

    // 5. Find authenticated user in database
    const users = await db
      .select({
        id: usersTable.id,
        name: usersTable.name,
        email: usersTable.email,
        phone: usersTable.phone,
        credits: usersTable.credits,
      })
      .from(usersTable)
      .where(eq(usersTable.email, email))
      .limit(1);

    // 6. User should already exist after registration
    if (users.length === 0) {
      return NextResponse.json(
        {
          error: "User account not found. Please register again.",
        },
        { status: 404 },
      );
    }

    // 7. Return user details without password
    return NextResponse.json(
      {
        success: true,
        user: users[0],
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Error fetching user:", error);

    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
