
import express from "express";

import {
  createTicket,
  getAuthorTickets,
  getAuthorTicket,
} from "../controllers/author/authorTicketController.js";

import {
  createTicketMessage,
} from "../controllers/author/ticketMessageController.js";

import { authenticate } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", authenticate, createTicket);
router.get("/", authenticate, getAuthorTickets);
router.get("/:ticketId", authenticate, getAuthorTicket);

router.post(
  "/:ticketId/messages",
  authenticate,
  createTicketMessage,
);

export default router;