import { Router } from "express";
import {
  uploadMovie,
  updateMovie,
  deleteMovie,
} from "../controllers/admin.controller.js";
import { verifyJWT, verifyAdmin } from "../middleware/auth.middleware.js";
import { upload } from "../middleware/multer.middleware.js";

const router = Router();

router.use(verifyJWT, verifyAdmin); // Apply to all admin routes

router.route("/movies").post(
  upload.fields([
    { name: "thumbnail", maxCount: 1 },
    { name: "banner", maxCount: 1 },
    { name: "trailer", maxCount: 1 },
    { name: "video", maxCount: 1 },
  ]),
  uploadMovie
);

router.route("/movies/:id").put(updateMovie).delete(deleteMovie);

export default router;
