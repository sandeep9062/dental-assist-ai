import { v2 as cloudinary, UploadApiResponse } from "cloudinary";

if (
  !process.env.CLOUDINARY_CLOUD_NAME ||
  !process.env.CLOUDINARY_API_KEY ||
  !process.env.CLOUDINARY_API_SECRET
) {
  console.warn("Cloudinary environment variables are not fully configured.");
}

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

/** A stable, per-user public id so re-uploading overwrites the old asset. */
export function profileImagePublicId(userId: number) {
  return `pearldesk/profile-images/user_${userId}`;
}

/** A stable, per-agent public id so re-uploading overwrites the old asset. */
export function agentImagePublicId(agentKey: string) {
  return `pearldesk/ai-agents/agent_${agentKey}`;
}

/**
 * Low-level helper: stream a buffer to Cloudinary under a full public id.
 *
 * NOTE: do not also pass `folder` when `public_id` already contains the
 * folder path — Cloudinary prepends `folder` to `public_id`, which produced
 * duplicated paths like pearldesk/profile-images/pearldesk/profile-images/...
 */
function uploadBuffer(buffer: Buffer, publicId: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        public_id: publicId,
        overwrite: true,
        invalidate: true, // purge CDN cache when overwriting
        resource_type: "image",
        use_filename: false,
        unique_filename: false,
      },
      (error, result) => {
        if (error || !result) {
          return reject(
            error ?? new Error("Cloudinary upload returned no result"),
          );
        }
        resolve((result as UploadApiResponse).secure_url);
      },
    );

    uploadStream.end(buffer);
  });
}

/** Upload a user profile image (replaces the previous one for that user). */
export function uploadImageBuffer(
  buffer: Buffer,
  userId: number,
  _filename?: string, // kept so existing callers (users/me/image) still compile
) {
  return uploadBuffer(buffer, profileImagePublicId(userId));
}

/** Upload an AI agent portrait (replaces the previous one for that agent). */
export function uploadAgentImageBuffer(buffer: Buffer, agentKey: string) {
  return uploadBuffer(buffer, agentImagePublicId(agentKey));
}

export { cloudinary };
