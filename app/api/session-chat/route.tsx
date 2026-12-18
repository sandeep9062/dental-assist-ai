import { NextRequest, NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { and, desc, eq } from "drizzle-orm";

import { SessionChatTable } from "@/config/schema";
import { db } from "@/config/db";
import { getAuthUser } from "@/lib/auth";

// POST: Create a new chat session
export async function POST(req: NextRequest) {
  try {
    // Use the same authentication method as /api/users/me
    const authUser = getAuthUser(req);

    if (!authUser) {
      return NextResponse.json(
        { error: "Unauthorized. Please sign in." },
        { status: 401 },
      );
    }

    const { notes, selectedDoctor, conversation, report } = await req.json();

    if (!selectedDoctor) {
      return NextResponse.json(
        { error: "Selected doctor is required." },
        { status: 400 },
      );
    }

    const sessionId = uuidv4();

    const [result] = await db
      .insert(SessionChatTable)
      .values({
        sessionId,
        createdBy: authUser.email,
        notes,
        selectedDoctor,
        conversation: conversation || null,
        report: report || null,
        voiceId: selectedDoctor?.voiceId || null,
      })
      .returning();

    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    console.error("Error creating session:", error);

    return NextResponse.json(
      { error: "Failed to create session." },
      { status: 500 },
    );
  }
}

// GET: Fetch all sessions or one session
export async function GET(req: NextRequest) {
  try {
    // Use the same authentication method as /api/users/me
    const authUser = getAuthUser(req);

    if (!authUser) {
      return NextResponse.json(
        { error: "Unauthorized. Please sign in." },
        { status: 401 },
      );
    }

    const { searchParams } = new URL(req.url);
    const sessionId = searchParams.get("sessionId");

    if (!sessionId) {
      return NextResponse.json(
        { error: "Session ID is required." },
        { status: 400 },
      );
    }

    // Fetch all sessions belonging to the logged-in user
    if (sessionId === "all") {
      const result = await db
        .select()
        .from(SessionChatTable)
        .where(eq(SessionChatTable.createdBy, authUser.email))
        .orderBy(desc(SessionChatTable.id));

      return NextResponse.json(result);
    }

    // Fetch one session only if it belongs to the logged-in user
    const [result] = await db
      .select()
      .from(SessionChatTable)
      .where(
        and(
          eq(SessionChatTable.sessionId, sessionId),
          eq(SessionChatTable.createdBy, authUser.email),
        ),
      )
      .limit(1);

    if (!result) {
      return NextResponse.json(
        { error: "Session not found." },
        { status: 404 },
      );
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error("Error fetching session:", error);

    return NextResponse.json(
      { error: "Failed to fetch session." },
      { status: 500 },
    );
  }
}
