import express from "express";
import {
  getAuthorDashboard,
  getAuthorBooks,
} from "../controllers/author/authorController.js";
import { authenticate } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/dashboard", authenticate, getAuthorDashboard);
router.get("/books", authenticate, getAuthorBooks);

export default router;
