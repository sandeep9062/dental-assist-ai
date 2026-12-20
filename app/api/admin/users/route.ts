import { NextRequest, NextResponse } from "next/server";
import { db } from "@/config/db";
import { usersTable } from "@/config/schema";
import { eq } from "drizzle-orm";
import { getAuthUser } from "@/lib/auth";

// GET /api/admin/users
// Returns every registered user (passwords excluded). Protected with the same
// JWT cookie authentication used by /api/users/me.
export async function GET(req: NextRequest) {
  const authUser = getAuthUser(req);

  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const allUsers = await db
      .select({
        id: usersTable.id,
        name: usersTable.name,
        email: usersTable.email,
        phone: usersTable.phone,
        image: usersTable.image,
        credits: usersTable.credits,
        plan: usersTable.plan,
        role: usersTable.role,
        status: usersTable.status,
        clinicId: usersTable.clinicId,
        createdAt: usersTable.createdAt,
        updatedAt: usersTable.updatedAt,
      })
      .from(usersTable)
      .orderBy(usersTable.id);

    return NextResponse.json({ users: allUsers });
  } catch (error) {
    console.error("Error listing users:", error);

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

// PATCH /api/admin/users
// Body: { id: number, role: "user" | "clinic_staff" | "admin" }
// Only an admin can change a user's role.
export async function PATCH(req: NextRequest) {
  const authUser = getAuthUser(req);

  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (authUser.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const body = await req.json();
    const { id, role } = body;

    const validRoles: readonly string[] = ["user", "clinic_staff", "admin"];
    if (typeof id !== "number" || !validRoles.includes(role)) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    const [updated] = await db
      .update(usersTable)
      .set({ role })
      .where(eq(usersTable.id, id))
      .returning({
        id: usersTable.id,
        role: usersTable.role,
      });

    if (!updated) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json(updated);
  } catch (error) {
    console.error("Update user role error:", error);

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
