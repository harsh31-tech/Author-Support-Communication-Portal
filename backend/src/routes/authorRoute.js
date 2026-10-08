import express from "express";
import { getAuthorDashboard } from "../controllers/authorController.js";
import { authenticate } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/dashboard", authenticate, getAuthorDashboard);

export default router;
