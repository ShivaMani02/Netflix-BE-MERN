import { Router } from "express";
import { registerUser, loginUser, logoutUser, getMe } from "../controllers/auth.controller.js";
import { verifyJWT } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";
import { registerValidator, loginValidator } from "../validators/auth.validator.js";

const router = Router();

router.route("/register").post(registerValidator, validate, registerUser);
router.route("/login").post(loginValidator, validate, loginUser);

// Secured routes
router.route("/logout").post(verifyJWT, logoutUser);
router.route("/me").get(verifyJWT, getMe);

export default router;
