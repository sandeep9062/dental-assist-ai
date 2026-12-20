import { NextRequest, NextResponse } from "next/server";
import { db } from "@/config/db";
import { usersTable } from "@/config/schema";
import { eq } from "drizzle-orm";
import { getAuthUser } from "@/lib/auth";
import { uploadImageBuffer } from "@/lib/cloudinary";
import {
  MAX_IMAGE_FILE_SIZE,
  ACCEPTED_IMAGE_MIME_TYPES,
} from "@/lib/upload";

/**
 * PATCH /api/users/me/image
 *
 * Uploads (or changes) the authenticated user's profile image.
 *
 * The client sends multipart/form-data with a single file field named `image`.
 * The file is streamed straight to Cloudinary (never written to disk) using the
 * memoryStorage configuration defined in @/lib/upload, then the user's
 * `usersTable.image` column is updated with the returned secure URL.
 *
 * Multer configuration (file size limit + accepted MIME types) is defined in
 * @/lib/upload and enforced here so the rules live in one place. Because Next.js
 * App Router parses multipart bodies via `req.formData()` rather than Express
 * middleware, we read the file from FormData and apply the multer-derived limits
 * explicitly before uploading.
 */
export async function PATCH(req: NextRequest) {
  try {
    const authUser = getAuthUser(req);

    if (!authUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await req.formData();
    const file = formData.get("image");

    if (!file || file === "") {
      return NextResponse.json(
        { error: "No image file provided. Use the `image` form field." },
        { status: 400 },
      );
    }

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Invalid file upload." },
        { status: 400 },
      );
    }

    // Enforce multer-derived file size limit.
    if (file.size > MAX_IMAGE_FILE_SIZE) {
      const maxMB = Math.round(MAX_IMAGE_FILE_SIZE / (1024 * 1024));
      return NextResponse.json(
        { error: `Image must be smaller than ${maxMB} MB.` },
        { status: 400 },
      );
    }

    // Enforce multer-derived accepted MIME types.
    if (
      !file.type ||
      !ACCEPTED_IMAGE_MIME_TYPES.includes(file.type as any)
    ) {
      return NextResponse.json(
        {
          error:
            "Only JPG, PNG and WebP images are allowed.",
        },
        { status: 400 },
      );
    }

    // Convert the uploaded File to a Buffer for Cloudinary streaming.
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Upload to Cloudinary (overwrites any existing asset for this user).
    const imageUrl = await uploadImageBuffer(buffer, authUser.id, file.name);

    // Persist the Cloudinary secure URL on the user record.
    const [updated] = await db
      .update(usersTable)
      .set({ image: imageUrl })
      .where(eq(usersTable.id, authUser.id))
      .returning({
        id: usersTable.id,
        name: usersTable.name,
        email: usersTable.email,
        phone: usersTable.phone,
        image: usersTable.image,
        credits: usersTable.credits,
      });

    if (!updated) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json(
      { success: true, user: updated, imageUrl },
      { status: 200 },
    );
  } catch (error) {
    console.error("Profile image upload error:", error);

    if (error instanceof Error && error.message.includes("Cloudinary")) {
      return NextResponse.json(
        { error: "Image upload failed. Please try again." },
        { status: 502 },
      );
    }

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
