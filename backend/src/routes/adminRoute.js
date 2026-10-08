import express from "express";
import { authenticate } from "../middlewares/authMiddleware.js";
import { authorize } from "../middlewares/roleMiddleware.js";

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

export default router;