import express from "express";
import { authenticate } from "../middlewares/authMiddleware.js";
import { authorize } from "../middlewares/roleMiddleware.js";
import {
  getAdminDashboard,
  getAdminTickets,
  updateAdminTicket,
} from "../controllers/adminController.js";

const router = express.Router();

router.get("/test", authenticate, authorize("ADMIN"), (req, res) => {
  res.json({
    message: "Admin access working",
    user: req.user,
  });
});
router.get("/dashboard", authenticate, authorize("ADMIN"), getAdminDashboard);

router.get("/tickets", authenticate, authorize("ADMIN"), getAdminTickets);

router.patch(
  "/tickets/:ticketId",
  authenticate,
  authorize("ADMIN"),
  updateAdminTicket,
);
export default router;
