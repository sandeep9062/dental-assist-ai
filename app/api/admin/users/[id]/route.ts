import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { and, eq, ne } from "drizzle-orm";
import { db } from "@/config/db";
import { usersTable } from "@/config/schema";
import { requireAdmin } from "@/lib/admin-auth";
import {
  dbErrorCode,
  parseUserInput,
  publicUserColumns,
} from "@/lib/admin-user-input";

type Ctx = { params: Promise<{ id: string }> };

const json = (error: string, status: number) =>
  NextResponse.json({ error }, { status });

const parseId = async ({ params }: Ctx) => {
  const id = Number((await params).id);
  return Number.isInteger(id) && id > 0 ? id : null;
};

const findUser = async (id: number) => {
  const [user] = await db
    .select(publicUserColumns)
    .from(usersTable)
    .where(eq(usersTable.id, id))
    .limit(1);
  return user;
};

export async function GET(req: NextRequest, ctx: Ctx) {
  try {
    const auth = await requireAdmin(req);
    if (auth.error) return auth.error;

    const id = await parseId(ctx);
    if (!id) return json("Invalid user id", 400);

    const user = await findUser(id);
    if (!user) return json("User not found", 404);

    return NextResponse.json({ user });
  } catch (err) {
    console.error("Error fetching user:", err);
    return json("Internal Server Error", 500);
  }
}

export async function PUT(req: NextRequest, ctx: Ctx) {
  try {
    const auth = await requireAdmin(req);
    if (auth.error) return auth.error;

    const id = await parseId(ctx);
    if (!id) return json("Invalid user id", 400);

    const body = await req.json().catch(() => null);
    const { error, data, password } = parseUserInput(body, "edit");
    if (!data) return json(error ?? "Invalid input", 400);

    if (!(await findUser(id))) return json("User not found", 404);

    // Don't let an admin lock themselves out
    if (id === auth.admin.id && (data.role !== "admin" || data.status !== "active")) {
      return json("You can't demote or suspend your own account", 400);
    }

    const duplicate = await db
      .select({ id: usersTable.id })
      .from(usersTable)
      .where(and(eq(usersTable.email, data.email), ne(usersTable.id, id)))
      .limit(1);
    if (duplicate.length) return json("Another user already has this email", 409);

    await db
      .update(usersTable)
      .set({
        ...data,
        updatedAt: new Date(),
        ...(password ? { password: await bcrypt.hash(password, 10) } : {}),
      })
      .where(eq(usersTable.id, id));

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Error updating user:", err);
    if (["23505", "1062"].includes(dbErrorCode(err))) {
      return json("Email or phone is already in use", 409);
    }
    return json("Internal Server Error", 500);
  }
}

export async function DELETE(req: NextRequest, ctx: Ctx) {
  try {
    const auth = await requireAdmin(req);
    if (auth.error) return auth.error;

    const id = await parseId(ctx);
    if (!id) return json("Invalid user id", 400);
    if (id === auth.admin.id) return json("You can't delete your own account", 400);
    if (!(await findUser(id))) return json("User not found", 404);

    await db.delete(usersTable).where(eq(usersTable.id, id));
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Error deleting user:", err);
    if (["23503", "1451"].includes(dbErrorCode(err))) {
      return json("This user has linked records. Suspend them instead.", 409);
    }
    return json("Internal Server Error", 500);
  }
}
