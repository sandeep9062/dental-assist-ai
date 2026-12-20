import multer from "multer";

/** Maximum allowed profile image size (5 MB). */
export const MAX_IMAGE_FILE_SIZE = 5 * 1024 * 1024;

/** MIME types accepted for profile images. */
export const ACCEPTED_IMAGE_MIME_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
] as const;

/**
 * Configured multer instance.
 *
 * Notes for Next.js App Router:
 * - `storage: multer.memoryStorage()` keeps the file in memory (a Buffer),
 *   which is ideal for streaming straight to Cloudinary instead of writing
 *   to disk.
 * - App Router parses multipart bodies via `req.formData()` rather than
 *   Express-style middleware, so this instance defines the storage rules,
 *   size limit and file filter that the upload route enforces.
 */
export const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_IMAGE_FILE_SIZE },
  fileFilter: (_req, file, cb) => {
    if (!ACCEPTED_IMAGE_MIME_TYPES.includes(file.mimetype as any)) {
      return cb(
        new Error("Only JPG, PNG and WebP images are allowed.") as any,
      );
    }
    cb(null, true);
  },
});
