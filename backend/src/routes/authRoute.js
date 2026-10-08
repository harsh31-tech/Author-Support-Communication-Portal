import express from "express";
import { register, login } from "../controllers/authController.js";
import { authenticate } from "../middlewares/authMiddleware.js";
import { authorize } from "../middlewares/roleMiddleware.js";
const router = express.Router();

router.post("/register", register);
router.post("/login", login);

router.get("/me", authenticate, (req, res) => {
  res.json({
    message: "You are authenticated",
    user: req.user,
  });
});

router.get(
  "/admin-test",
  authenticate,
  authorize("ADMIN"),
  (req, res) => {
    res.json({
      message: "Welcome Admin",
      user: req.user,
    });
  }
);

router.get(
  "/author-test",
  authenticate,
  authorize("AUTHOR"),
  (req, res) => {
    res.json({
      message: "Welcome Author",
      user: req.user,
    });
  }
);

export default router;
