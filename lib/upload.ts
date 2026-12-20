/** Maximum allowed profile image size (5 MB). */
export const MAX_IMAGE_FILE_SIZE = 5 * 1024 * 1024;

/** MIME types accepted for profile images. */
export const ACCEPTED_IMAGE_MIME_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
] as const;
