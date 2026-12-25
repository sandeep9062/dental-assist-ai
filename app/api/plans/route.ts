import { NextResponse } from "next/server";
import { asc, eq } from "drizzle-orm";
import { db } from "@/config/db";
import { plansTable } from "@/config/schema";

// GET /api/plans
// Public list of active plans shown on the pricing page.
export async function GET() {
  try {
    const plans = await db
      .select({
        id: plansTable.id,
        name: plansTable.name,
        slug: plansTable.slug,
        description: plansTable.description,
        price: plansTable.price,
        currency: plansTable.currency,
        interval: plansTable.interval,
        features: plansTable.features,
        cta: plansTable.cta,
        href: plansTable.href,
        isActive: plansTable.isActive,
        isFeatured: plansTable.isFeatured,
        sortOrder: plansTable.sortOrder,
      })
      .from(plansTable)
      .where(eq(plansTable.isActive, true))
      .orderBy(asc(plansTable.sortOrder), asc(plansTable.id));

    return NextResponse.json({ plans });
  } catch (error) {
    console.error("Error listing plans:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
