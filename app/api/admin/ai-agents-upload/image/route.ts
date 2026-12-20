import { NextRequest, NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { uploadAgentImageBuffer } from "@/lib/cloudinary";
import { ACCEPTED_IMAGE_MIME_TYPES, MAX_IMAGE_FILE_SIZE } from "@/lib/upload";

// Cloudinary SDK + Buffer need the Node runtime (not Edge).
export const runtime = "nodejs";

// POST /api/admin/ai-agents-upload/image?id=123   (id optional for new agents)
// Body: multipart/form-data with an "image" file field.
// Returns: { imageUrl }
export async function POST(req: NextRequest) {
  const authUser = getAuthUser(req);

  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("image");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "No image file provided" },
        { status: 400 },
      );
    }

    if (!ACCEPTED_IMAGE_MIME_TYPES.includes(file.type)) {
      return NextResponse.json(
        { error: "Only JPG, PNG and WebP images are allowed." },
        { status: 400 },
      );
    }

    if (file.size > MAX_IMAGE_FILE_SIZE) {
      return NextResponse.json(
        { error: "Image must be 5 MB or smaller." },
        { status: 400 },
      );
    }

    // Existing agent -> stable id (overwrites old image).
    // New agent (no id yet) -> unique key.
    const idParam = new URL(req.url).searchParams.get("id");
    const agentKey =
      idParam && /^\d+$/.test(idParam) ? idParam : `new_${Date.now()}`;

    const buffer = Buffer.from(await file.arrayBuffer());
    const imageUrl = await uploadAgentImageBuffer(buffer, agentKey);

    return NextResponse.json({ imageUrl });
  } catch (error) {
    console.error("Error uploading ai agent image:", error);

    return NextResponse.json(
      { error: "Failed to upload image" },
      { status: 500 },
    );
  }
}
