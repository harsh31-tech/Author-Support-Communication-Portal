import prisma from "../../lib/prisma.js";
import { getIO } from "../../lib/socket.js";

export const createTicketMessage = async (req, res) => {
  try {
    const { ticketId } = req.params;
    const { message } = req.body;
    const userId = req.user.userId;
    const role = req.user.role;

    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        message: "Message is required",
      });
    }

    const ticket = await prisma.ticket.findUnique({
      where: { ticketId },
      include: {
        author: {
          select: { id: true, userId: true },
        },
      },
    });

    if (!ticket) {
      return res.status(404).json({
        message: "Ticket not found",
      });
    }

    // Authors may reply only to their own tickets.
    if (role === "AUTHOR" && ticket.author.userId !== userId) {
      return res.status(403).json({
        message: "You cannot reply to this ticket",
      });
    }

    if (role !== "AUTHOR" && role !== "ADMIN") {
      return res.status(403).json({
        message: "You are not allowed to send messages",
      });
    }

    if (["RESOLVED", "CLOSED"].includes(ticket.status)) {
      return res.status(400).json({
        message: "This ticket is closed for replies",
      });
    }

    const savedMessage = await prisma.ticketMessage.create({
      data: {
        message: message.trim(),
        isAdmin: role === "ADMIN",
        ticketId: ticket.id,
      },
    });

    const io = getIO();

    // Deliver the new message to clients viewing this ticket.
    io.to(`ticket:${ticket.id}`).emit("ticket:message", {
      ticketId: ticket.id,
      message: savedMessage,
    });

    // Refresh the author's ticket list and detail page.
    io.to(`author:${ticket.author.userId}`).emit("ticket:message", {
      ticketId: ticket.id,
      message: savedMessage,
    });

    // Notify admin clients.
    io.to("admins").emit("ticket:message", {
      ticketId: ticket.id,
      message: savedMessage,
    });

    return res.status(201).json({
      message: "Message sent successfully",
      ticketMessage: savedMessage,
    });
  } catch (error) {
    console.error("CREATE TICKET MESSAGE ERROR:", error);

    return res.status(500).json({
      message: "Failed to send message",
    });
  }
};
