import { Router } from "express";
import {
  toggleWatchlist,
  getWatchlist,
  updateContinueWatching,
} from "../controllers/user.controller.js";
import { verifyJWT } from "../middleware/auth.middleware.js";

const router = Router();

router.use(verifyJWT); // Apply verifyJWT middleware to all routes in this file

router.route("/watchlist").get(getWatchlist);
router.route("/watchlist/:movieId").post(toggleWatchlist);
router.route("/continue-watching").post(updateContinueWatching);

export default router;
