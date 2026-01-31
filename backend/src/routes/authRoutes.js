import express from "express";
import { register, login, getCurrentUser } from "../controllers/authController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * AUTH ROUTES
 * 
 * POST /api/auth/register - Create new account
 * POST /api/auth/login    - Login to existing account
 * GET  /api/auth/me       - Get current user (requires auth token)
 */

// Public routes (no authentication required)
router.post("/register", register);
router.post("/login", login);

// Protected route (requires valid JWT token)
router.get("/me", authMiddleware, getCurrentUser);

export default router;
