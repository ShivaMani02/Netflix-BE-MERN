import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import { cloudinary } from "../config/cloudinary.js";
import { ApiError } from "../utils/ApiError.js";

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "netflix-backend",
    resource_type: "auto",
    allowed_formats: ["jpg", "png", "jpeg", "webp", "mp4", "mkv", "avi"],
  },
});

// Security: Prevent malicious files from even being sent to Cloudinary
const fileFilter = (req, file, cb) => {
  const allowedMimeTypes = [
    "image/jpeg",
    "image/jpg",
    "image/png",
    "image/webp",
    "video/mp4",
    "video/x-matroska", // mkv
    "video/avi",
  ];

  if (allowedMimeTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new ApiError(400, "Invalid file type. Only JPG, PNG, WEBP images and MP4, MKV, AVI videos are allowed!"), false);
  }
};

export const upload = multer({ 
  storage: storage,
  limits: {
    fileSize: 100 * 1024 * 1024, // Safety limit: 100MB max per file to avoid bandwidth abuse
  },
  fileFilter: fileFilter
});
