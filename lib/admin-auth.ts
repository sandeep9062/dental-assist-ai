import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { eq } from "drizzle-orm";
import { db } from "@/config/db";
import { usersTable } from "@/config/schema";

const fail = (error: string, status: number) => ({
  error: NextResponse.json({ error }, { status }),
  admin: null,
});

/** Allows the request only if the cookie belongs to an active admin. */
export async function requireAdmin(req: NextRequest) {
  const secret = process.env.JWT_SECRET;
  if (!secret) return fail("Server authentication configuration error", 500);

  const token = req.cookies.get("token")?.value;
  if (!token) return fail("Unauthorized. Please sign in.", 401);

  let email: unknown;
  try {
    const payload = jwt.verify(token, secret);
    email = typeof payload === "string" ? undefined : payload.email;
  } catch {
    return fail("Invalid or expired token", 401);
  }
  if (typeof email !== "string" || !email) {
    return fail("Invalid authentication token", 401);
  }

  // Read the role from the database, so a demoted admin loses access at once
  const [admin] = await db
    .select({
      id: usersTable.id,
      role: usersTable.role,
      status: usersTable.status,
    })
    .from(usersTable)
    .where(eq(usersTable.email, email))
    .limit(1);

  if (!admin || admin.role !== "admin" || admin.status === "suspended") {
    return fail("Admin access required", 403);
  }

  return { error: null, admin };
}
