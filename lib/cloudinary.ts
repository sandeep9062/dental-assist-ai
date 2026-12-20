import { v2 as cloudinary, UploadApiResponse } from "cloudinary";

if (!process.env.CLOUDINARY_CLOUD_NAME ||
    !process.env.CLOUDINARY_API_KEY ||
    !process.env.CLOUDINARY_API_SECRET) {
  console.warn("Cloudinary environment variables are not fully configured.");
}

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

/** A stable, per-user public id so re-uploading overwrites the old asset. */
export function profileImagePublicId(userId: number) {
  return `pearldesk/profile-images/user_${userId}`;
}

/**
 * Upload an image buffer to Cloudinary.
 * Replaces any existing profile image for the same user (same public_id).
 */
export async function uploadImageBuffer(
  buffer: Buffer,
  userId: number,
  filename: string,
): Promise<string> {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "pearldesk/profile-images",
        public_id: profileImagePublicId(userId),
        overwrite: true,
        resource_type: "image",
        // Keep the original filename as a display name, not part of the public id.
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

export { cloudinary };
