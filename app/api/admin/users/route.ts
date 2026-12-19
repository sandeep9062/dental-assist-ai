import { NextRequest, NextResponse } from "next/server";
import { db } from "@/config/db";
import { usersTable } from "@/config/schema";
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
        credits: usersTable.credits,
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
