import { Router } from "express";
import {
  getMovies,
  getTrendingMovies,
  getMovieById,
  streamMovie,
} from "../controllers/movie.controller.js";
import { verifyJWT } from "../middleware/auth.middleware.js";

const router = Router();

router.route("/").get(getMovies);
router.route("/trending").get(getTrendingMovies);
router.route("/:id").get(verifyJWT, getMovieById); // Protected to increment view and require auth
router.route("/:id/stream").get(verifyJWT, streamMovie); // Secure proxy stream

export default router;
