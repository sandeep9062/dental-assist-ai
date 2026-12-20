import multer from "multer";
import path from "path";

// Configure multer storage: keep files in memory (for Cloudinary upload)
const storage = multer.memoryStorage();

// Filter to only accept images
const fileFilter = (req: any, file: any, cb: any) => {
  if (file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else {
    cb(new Error("Not an image!"), false);
  }
};

const upload = multer({ storage, fileFilter });

export default upload;
