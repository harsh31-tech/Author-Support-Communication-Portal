import express from "express";
import { authenticate } from "../middlewares/authMiddleware.js";
import { authorize } from "../middlewares/roleMiddleware.js";
import { getAdminDashboard } from "../controllers/adminController.js";

const router = express.Router();

router.get(
  "/test",
  authenticate,
  authorize("ADMIN"),
  (req, res) => {
    res.json({
      message: "Admin access working",
      user: req.user,
    });
  }
);
router.get(
  "/dashboard",
  authenticate,
  authorize("ADMIN"),
  getAdminDashboard
);
export default router;