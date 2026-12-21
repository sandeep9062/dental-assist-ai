import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { db } from "@/config/db";
import { usersTable } from "@/config/schema";
import { requireAdmin } from "@/lib/admin-auth";
import { dbErrorCode, parseUserInput } from "@/lib/admin-user-input";

export async function POST(req: NextRequest) {
  try {
    const auth = await requireAdmin(req);
    if (auth.error) return auth.error;

    const body = await req.json().catch(() => null);
    const { error, data, password } = parseUserInput(body, "create");
    if (!data) return NextResponse.json({ error }, { status: 400 });

    const existing = await db
      .select({ id: usersTable.id })
      .from(usersTable)
      .where(eq(usersTable.email, data.email))
      .limit(1);
    if (existing.length) {
      return NextResponse.json(
        { error: "A user with this email already exists" },
        { status: 409 },
      );
    }

    await db.insert(usersTable).values({
      ...data,
      password: await bcrypt.hash(password, 10),
    });

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (err) {
    console.error("Error creating user:", err);
    if (["23505", "1062"].includes(dbErrorCode(err))) {
      return NextResponse.json(
        { error: "Email or phone is already in use" },
        { status: 409 },
      );
    }
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
