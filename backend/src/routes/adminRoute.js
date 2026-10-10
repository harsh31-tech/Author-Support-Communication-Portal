import express from "express";
import { authenticate } from "../middlewares/authMiddleware.js";
import { authorize } from "../middlewares/roleMiddleware.js";
import { getAdminDashboard } from "../controllers/admin/dashboardController.js";
import {
  getAdminTickets,
  getAdminTicketDetails,
  updateAdminTicket,
} from "../controllers/admin/adminTicketController.js";
import { createTicketNote } from "../controllers/admin/ticketNoteController.js";
import { createTicketMessage } from "../controllers/author/ticketMessageController.js";
import { generateAdminTicketDraft } from "../controllers/admin/adminTicketController.js";

const router = express.Router();

router.get("/test", authenticate, authorize("ADMIN"), (req, res) => {
  res.json({
    message: "Admin access working",
    user: req.user,
  });
});
router.get("/dashboard", authenticate, authorize("ADMIN"), getAdminDashboard);

router.get("/tickets", authenticate, authorize("ADMIN"), getAdminTickets);

router.get(
  "/tickets/:ticketId",
  authenticate,
  authorize("ADMIN"),
  getAdminTicketDetails,
);

router.patch(
  "/tickets/:ticketId",
  authenticate,
  authorize("ADMIN"),
  updateAdminTicket,
);

router.post(
  "/tickets/:ticketId/messages",
  authenticate,
  authorize("ADMIN"),
  createTicketMessage,
);
router.post(
  "/tickets/:ticketId/notes",
  authenticate,
  authorize("ADMIN"),
  createTicketNote,
);

router.post(
  "/tickets/:ticketId/ai-draft",
  authenticate,
  authorize("ADMIN"),
  generateAdminTicketDraft,
);
export default router;
