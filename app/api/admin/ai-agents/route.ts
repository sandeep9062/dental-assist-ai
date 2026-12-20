import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/config/db";
import { aiAgentsTable } from "@/config/schema";
import { getAuthUser } from "@/lib/auth";

// GET /api/admin/ai-agents
// Returns every AI agent stored in the ai_agents database table.
// Protected with the same JWT cookie authentication used by /api/admin/users.
export async function GET(req: NextRequest) {
  const authUser = getAuthUser(req);

  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const agents = await db
      .select({
        id: aiAgentsTable.id,
        name: aiAgentsTable.name,
        image: aiAgentsTable.image,
        specialist: aiAgentsTable.specialist,
        description: aiAgentsTable.description,
        voiceId: aiAgentsTable.voiceId,
        agentPrompt: aiAgentsTable.agentPrompt,
        promptVersion: aiAgentsTable.promptVersion,
        active: aiAgentsTable.active,
        createdAt: aiAgentsTable.createdAt,
        updatedAt: aiAgentsTable.updatedAt,
      })
      .from(aiAgentsTable)
      .orderBy(aiAgentsTable.id);

    return NextResponse.json({ agents });
  } catch (error) {
    console.error("Error listing ai agents:", error);

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

// POST /api/admin/ai-agents
// Creates a new AI agent in the ai_agents database table.
// Protected with the same JWT cookie authentication used by /api/admin/users.
export async function POST(req: NextRequest) {
  const authUser = getAuthUser(req);

  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const {
      name,
      image,
      specialist,
      description,
      voiceId,
      agentPrompt,
      promptVersion,
      active,
    } = body;

    // Validate required fields
    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof image !== "string" ||
      !image.trim() ||
      typeof specialist !== "string" ||
      !specialist.trim() ||
      typeof description !== "string" ||
      !description.trim() ||
      typeof voiceId !== "string" ||
      !voiceId.trim() ||
      typeof agentPrompt !== "string" ||
      !agentPrompt.trim()
    ) {
      return NextResponse.json(
        { error: "Please provide all required fields" },
        { status: 400 },
      );
    }

    const [agent] = await db
      .insert(aiAgentsTable)
      .values({
        name: name.trim(),
        image: image.trim(),
        specialist: specialist.trim(),
        description: description.trim(),
        voiceId: voiceId.trim(),
        agentPrompt: agentPrompt.trim(),
        promptVersion:
          typeof promptVersion === "number" ? promptVersion : 1,
        active: typeof active === "boolean" ? active : true,
      })
      .returning({
        id: aiAgentsTable.id,
        name: aiAgentsTable.name,
        image: aiAgentsTable.image,
        specialist: aiAgentsTable.specialist,
        description: aiAgentsTable.description,
        voiceId: aiAgentsTable.voiceId,
        agentPrompt: aiAgentsTable.agentPrompt,
        promptVersion: aiAgentsTable.promptVersion,
        active: aiAgentsTable.active,
        createdAt: aiAgentsTable.createdAt,
        updatedAt: aiAgentsTable.updatedAt,
      });

    return NextResponse.json({ agent }, { status: 201 });
  } catch (error) {
    console.error("Error creating ai agent:", error);

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

// PATCH /api/admin/ai-agents?id=123
// Updates an existing AI agent in the ai_agents database table.
// Protected with the same JWT cookie authentication used by /api/admin/users.
export async function PATCH(req: NextRequest) {
  const authUser = getAuthUser(req);

  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { error: "Agent ID is required" },
        { status: 400 },
      );
    }

    const body = await req.json();
    const {
      name,
      image,
      specialist,
      description,
      voiceId,
      agentPrompt,
      promptVersion,
      active,
    } = body;

    // Validate required fields
    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof image !== "string" ||
      !image.trim() ||
      typeof specialist !== "string" ||
      !specialist.trim() ||
      typeof description !== "string" ||
      !description.trim() ||
      typeof voiceId !== "string" ||
      !voiceId.trim() ||
      typeof agentPrompt !== "string" ||
      !agentPrompt.trim()
    ) {
      return NextResponse.json(
        { error: "Please provide all required fields" },
        { status: 400 },
      );
    }

    const [agent] = await db
      .update(aiAgentsTable)
      .set({
        name: name.trim(),
        image: image.trim(),
        specialist: specialist.trim(),
        description: description.trim(),
        voiceId: voiceId.trim(),
        agentPrompt: agentPrompt.trim(),
        promptVersion:
          typeof promptVersion === "number" ? promptVersion : 1,
        active: typeof active === "boolean" ? active : true,
        updatedAt: new Date(),
      })
      .where(eq(aiAgentsTable.id, parseInt(id, 10)))
      .returning({
        id: aiAgentsTable.id,
        name: aiAgentsTable.name,
        image: aiAgentsTable.image,
        specialist: aiAgentsTable.specialist,
        description: aiAgentsTable.description,
        voiceId: aiAgentsTable.voiceId,
        agentPrompt: aiAgentsTable.agentPrompt,
        promptVersion: aiAgentsTable.promptVersion,
        active: aiAgentsTable.active,
        createdAt: aiAgentsTable.createdAt,
        updatedAt: aiAgentsTable.updatedAt,
      });

    if (!agent) {
      return NextResponse.json(
        { error: "Agent not found" },
        { status: 404 },
      );
    }

    return NextResponse.json({ agent });
  } catch (error) {
    console.error("Error updating ai agent:", error);

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
