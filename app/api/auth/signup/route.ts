import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { db } from "@/config/db";
import { usersTable } from "@/config/schema";
import { eq, or } from "drizzle-orm";

export async function POST(req: NextRequest) {
  try {
    const { fullName, email, phone, password, role } = await req.json();

    const validRoles: readonly string[] = ["user", "clinic_staff"];
    const userRole = validRoles.includes(role) ? role : "user";

    // Validate input
    if (
      typeof fullName !== "string" ||
      typeof email !== "string" ||
      typeof phone !== "string" ||
      typeof password !== "string" ||
      !fullName.trim() ||
      !email.trim() ||
      !phone.trim() ||
      password.length < 6
    ) {
      return NextResponse.json(
        { error: "Please provide valid registration details" },
        { status: 400 },
      );
    }

    const normalizedEmail = email.trim().toLowerCase();
    const normalizedName = fullName.trim();
    const normalizedPhone = phone.trim();

    // Check JWT secret
    const secret = process.env.JWT_SECRET;

    if (!secret) {
      throw new Error("JWT_SECRET is missing");
    }

    // Check duplicate email or phone
    const conditions = [
      eq(usersTable.email, normalizedEmail),
      eq(usersTable.phone, normalizedPhone),
    ];

    const existingUsers = await db
      .select({ id: usersTable.id })
      .from(usersTable)
      .where(or(...conditions));

    if (existingUsers.length > 0) {
      return NextResponse.json(
        {
          error: "Email or phone number is already registered",
        },
        { status: 409 },
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const [user] = await db
      .insert(usersTable)
      .values({
        name: normalizedName,
        email: normalizedEmail,
        phone: normalizedPhone,
        password: hashedPassword,
        role: userRole,
        credits: 0,
      })
      .returning();

    // Create JWT
    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
      secret,
      { expiresIn: "7d" },
    );

    // Set HTTP-only cookie
    const response = NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });

    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("Signup error:", error);

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
