import express from "express";
import {
  createTicket,
  getAuthorTickets,
  getAuthorTicket,
} from "../controllers/ticketController.js"
import { authenticate } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", authenticate, createTicket);
router.get("/", authenticate, getAuthorTickets);
router.get("/:ticketId", authenticate, getAuthorTicket);

export default router;
