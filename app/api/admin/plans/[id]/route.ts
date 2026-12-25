import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/config/db";
import { plansTable } from "@/config/schema";
import { requireAdmin } from "@/lib/admin-auth";
import { z } from "zod";

const planSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  slug: z
    .string()
    .trim()
    .min(2, "Slug must be at least 2 characters")
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens"),
  description: z.string().default(""),
  price: z.preprocess(
    (v) => Number(v),
    z.number().int().nonnegative("Price must be a whole number, 0 or more"),
  ),
  currency: z.string().length(3, "Currency must be a 3-letter code"),
  interval: z.enum(["month", "year", "forever", "custom"]),
  features: z.array(z.string()).default([]),
  cta: z.string().default("Choose plan"),
  href: z.string().default("/sign-in"),
  isActive: z.boolean().default(true),
  isFeatured: z.boolean().default(false),
  sortOrder: z.preprocess((v) => Number(v), z.number().int().default(0)),
});

type Ctx = { params: Promise<{ id: string }> };

const json = (error: string, status: number) =>
  NextResponse.json({ error }, { status });

const parseId = async ({ params }: Ctx) => {
  const id = Number((await params).id);
  return Number.isInteger(id) && id > 0 ? id : null;
};

const findPlan = async (id: number) => {
  const [plan] = await db.select().from(plansTable).where(eq(plansTable.id, id)).limit(1);
  return plan;
};

// GET /api/admin/plans/[id]
export async function GET(req: NextRequest, ctx: Ctx) {
  try {
    const auth = await requireAdmin(req);
    if (auth.error) return auth.error;

    const id = await parseId(ctx);
    if (!id) return json("Invalid plan id", 400);

    const plan = await findPlan(id);
    if (!plan) return json("Plan not found", 404);

    return NextResponse.json({ plan });
  } catch (err) {
    console.error("Error fetching plan:", err);
    return json("Internal Server Error", 500);
  }
}

// PUT /api/admin/plans/[id] — replace a plan
export async function PUT(req: NextRequest, ctx: Ctx) {
  try {
    const auth = await requireAdmin(req);
    if (auth.error) return auth.error;

    const id = await parseId(ctx);
    if (!id) return json("Invalid plan id", 400);

    const body = await req.json().catch(() => null);
    const parsed = planSchema.safeParse(body);
    if (!parsed.success) {
      return json(parsed.error.issues.map((e) => e.message).join(", "), 400);
    }
    const data = parsed.data;

    if (!(await findPlan(id))) return json("Plan not found", 404);

    const duplicate = await db
      .select({ id: plansTable.id })
      .from(plansTable)
      .where(eq(plansTable.slug, data.slug))
      .limit(1);
    if (duplicate.length && duplicate[0].id !== id) {
      return json("A plan with this slug already exists", 409);
    }

    await db
      .update(plansTable)
      .set({
        ...data,
        updatedAt: new Date(),
      })
      .where(eq(plansTable.id, id));

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Error updating plan:", err);
    return json("Internal Server Error", 500);
  }
}

// PATCH /api/admin/plans/[id] — partial update (e.g. toggle active/featured)
export async function PATCH(req: NextRequest, ctx: Ctx) {
  try {
    const auth = await requireAdmin(req);
    if (auth.error) return auth.error;

    const id = await parseId(ctx);
    if (!id) return json("Invalid plan id", 400);

    if (!(await findPlan(id))) return json("Plan not found", 404);

    const body = await req.json().catch(() => null);
    const parsed = planSchema.partial().safeParse(body);
    if (!parsed.success) {
      return json(parsed.error.issues.map((e) => e.message).join(", "), 400);
    }
    const data = parsed.data;

    if (data.slug) {
      const duplicate = await db
        .select({ id: plansTable.id })
        .from(plansTable)
        .where(eq(plansTable.slug, data.slug))
        .limit(1);
      if (duplicate.length && duplicate[0].id !== id) {
        return json("A plan with this slug already exists", 409);
      }
    }

    await db
      .update(plansTable)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(plansTable.id, id));

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Error patching plan:", err);
    return json("Internal Server Error", 500);
  }
}

// DELETE /api/admin/plans/[id]
export async function DELETE(req: NextRequest, ctx: Ctx) {
  try {
    const auth = await requireAdmin(req);
    if (auth.error) return auth.error;

    const id = await parseId(ctx);
    if (!id) return json("Invalid plan id", 400);
    if (!(await findPlan(id))) return json("Plan not found", 404);

    await db.delete(plansTable).where(eq(plansTable.id, id));
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Error deleting plan:", err);
    return json("Internal Server Error", 500);
  }
}
