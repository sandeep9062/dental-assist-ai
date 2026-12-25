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

const json = (error: string, status: number) =>
  NextResponse.json({ error }, { status });

// GET /api/admin/plans — admin list of all plans (active and inactive)
export async function GET(req: NextRequest) {
  try {
    const auth = await requireAdmin(req);
    if (auth.error) return auth.error;

    const plans = await db
      .select()
      .from(plansTable)
      .orderBy(plansTable.sortOrder, plansTable.id);

    return NextResponse.json({ plans });
  } catch (error) {
    console.error("Error listing plans:", error);
    return json("Internal server error", 500);
  }
}

// POST /api/admin/plans — create a new plan
export async function POST(req: NextRequest) {
  try {
    const auth = await requireAdmin(req);
    if (auth.error) return auth.error;

    const body = await req.json().catch(() => null);
    const parsed = planSchema.safeParse(body);
    if (!parsed.success) {
      return json(
        parsed.error.issues.map((e) => e.message).join(", "),
        400,
      );
    }
    const data = parsed.data;

    const existing = await db
      .select({ id: plansTable.id })
      .from(plansTable)
      .where(eq(plansTable.slug, data.slug))
      .limit(1);
    if (existing.length) {
      return json("A plan with this slug already exists", 409);
    }

    const [plan] = await db
      .insert(plansTable)
      .values({
        name: data.name,
        slug: data.slug,
        description: data.description,
        price: data.price,
        currency: data.currency,
        interval: data.interval,
        features: data.features,
        cta: data.cta,
        href: data.href,
        isActive: data.isActive,
        isFeatured: data.isFeatured,
        sortOrder: data.sortOrder,
      })
      .returning();

    return NextResponse.json({ plan }, { status: 201 });
  } catch (error) {
    console.error("Error creating plan:", error);
    return json("Internal server error", 500);
  }
}
