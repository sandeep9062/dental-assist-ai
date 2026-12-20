import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/config/db";
import { aiAgentsTable } from "@/config/schema";
import { getAuthUser } from "@/lib/auth";

const agentColumns = {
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
};

const REQUIRED_STRING_FIELDS = [
  "name",
  "image",
  "specialist",
  "description",
  "voiceId",
  "agentPrompt",
] as const;

/** Validates + normalizes the request body. Returns null when invalid. */
function parseAgentBody(body: any) {
  if (!body || typeof body !== "object") return null;

  for (const field of REQUIRED_STRING_FIELDS) {
    if (typeof body[field] !== "string" || !body[field].trim()) return null;
  }

  return {
    name: body.name.trim() as string,
    image: body.image.trim() as string,
    specialist: body.specialist.trim() as string,
    description: body.description.trim() as string,
    voiceId: body.voiceId.trim() as string,
    agentPrompt: body.agentPrompt.trim() as string,
    promptVersion:
      Number.isInteger(body.promptVersion) && body.promptVersion > 0
        ? (body.promptVersion as number)
        : 1,
    active: typeof body.active === "boolean" ? (body.active as boolean) : true,
  };
}

function parseId(value: string | null): number | null {
  if (!value || !/^\d+$/.test(value)) return null;
  return parseInt(value, 10);
}

// GET /api/admin/ai-agents            -> all agents
// GET /api/admin/ai-agents?id=123     -> only that agent (used by the edit form)
// Protected with the same JWT cookie authentication used by /api/admin/users.
export async function GET(req: NextRequest) {
  const authUser = getAuthUser(req);

  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const idParam = new URL(req.url).searchParams.get("id");

    if (idParam !== null) {
      const id = parseId(idParam);

      if (id === null) {
        return NextResponse.json(
          { error: "Invalid agent ID" },
          { status: 400 },
        );
      }

      const agents = await db
        .select(agentColumns)
        .from(aiAgentsTable)
        .where(eq(aiAgentsTable.id, id));

      return NextResponse.json({ agents });
    }

    const agents = await db
      .select(agentColumns)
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
export async function POST(req: NextRequest) {
  const authUser = getAuthUser(req);

  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const values = parseAgentBody(await req.json());

    if (!values) {
      return NextResponse.json(
        { error: "Please provide all required fields" },
        { status: 400 },
      );
    }

    const [agent] = await db
      .insert(aiAgentsTable)
      .values(values)
      .returning(agentColumns);

    return NextResponse.json({ agent }, { status: 201 });
  } catch (error) {
    console.error("Error creating ai agent:", error);

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

// DELETE /api/admin/ai-agents?id=123
// Permanently deletes an AI agent from the ai_agents database table.
export async function DELETE(req: NextRequest) {
  const authUser = getAuthUser(req);

  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const id = parseId(new URL(req.url).searchParams.get("id"));

    if (id === null) {
      return NextResponse.json(
        { error: "A valid agent ID is required" },
        { status: 400 },
      );
    }

    const [deleted] = await db
      .delete(aiAgentsTable)
      .where(eq(aiAgentsTable.id, id))
      .returning({ id: aiAgentsTable.id });

    if (!deleted) {
      return NextResponse.json({ error: "Agent not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting ai agent:", error);

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

// PATCH /api/admin/ai-agents?id=123
// Updates an existing AI agent in the ai_agents database table.
export async function PATCH(req: NextRequest) {
  const authUser = getAuthUser(req);

  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const id = parseId(new URL(req.url).searchParams.get("id"));

    if (id === null) {
      return NextResponse.json(
        { error: "A valid agent ID is required" },
        { status: 400 },
      );
    }

    const values = parseAgentBody(await req.json());

    if (!values) {
      return NextResponse.json(
        { error: "Please provide all required fields" },
        { status: 400 },
      );
    }

    const [agent] = await db
      .update(aiAgentsTable)
      .set({ ...values, updatedAt: new Date() })
      .where(eq(aiAgentsTable.id, id))
      .returning(agentColumns);

    if (!agent) {
      return NextResponse.json({ error: "Agent not found" }, { status: 404 });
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
