import prisma from "../../lib/prisma.js";
import { getIO } from "../../lib/socket.js";
import { generateResponseDraft } from "../../services/aiService.js";

const VALID_STATUSES = ["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"];

const VALID_CATEGORIES = [
  "ROYALTY_PAYMENTS",
  "ISBN_METADATA",
  "PRINTING_QUALITY",
  "DISTRIBUTION_AVAILABILITY",
  "BOOK_STATUS_PRODUCTION",
  "GENERAL_INQUIRY",
];

const VALID_PRIORITIES = ["CRITICAL", "HIGH", "MEDIUM", "LOW"];

const ticketRelations = {
  author: {
    select: {
      id: true,
      authorId: true,
      name: true,
      email: true,
    },
  },
  book: {
    select: {
      id: true,
      bookId: true,
      title: true,
    },
  },
  assignedAdmin: {
    select: {
      id: true,
      name: true,
      email: true,
    },
  },
};

// GET /admin/tickets
export const getAdminTickets = async (req, res) => {
  try {
    const {
      status,
      category,
      priority,
      search = "",
      dateFrom,
      dateTo,
    } = req.query;

    if (status && !VALID_STATUSES.includes(status)) {
      return res.status(400).json({
        message: "Invalid ticket status",
      });
    }

    if (category && !VALID_CATEGORIES.includes(category)) {
      return res.status(400).json({
        message: "Invalid ticket category",
      });
    }

    if (priority && !VALID_PRIORITIES.includes(priority)) {
      return res.status(400).json({
        message: "Invalid ticket priority",
      });
    }

    const where = {};

    if (status) where.status = status;
    if (category) where.category = category;
    if (priority) where.priority = priority;

    if (search.trim()) {
      const term = search.trim();

      where.OR = [
        {
          ticketId: {
            contains: term,
            mode: "insensitive",
          },
        },
        {
          subject: {
            contains: term,
            mode: "insensitive",
          },
        },
        {
          author: {
            is: {
              name: {
                contains: term,
                mode: "insensitive",
              },
            },
          },
        },
      ];
    }

    if (dateFrom || dateTo) {
      const createdAt = {};

      if (dateFrom) {
        const from = new Date(dateFrom);

        if (Number.isNaN(from.getTime())) {
          return res.status(400).json({
            message: "Invalid start date",
          });
        }

        createdAt.gte = from;
      }

      if (dateTo) {
        const to = new Date(dateTo);

        if (Number.isNaN(to.getTime())) {
          return res.status(400).json({
            message: "Invalid end date",
          });
        }

        if (/^\d{4}-\d{2}-\d{2}$/.test(dateTo)) {
          to.setUTCHours(23, 59, 59, 999);
        }

        createdAt.lte = to;
      }

      if (createdAt.gte && createdAt.lte && createdAt.gte > createdAt.lte) {
        return res.status(400).json({
          message: "Start date must be before end date",
        });
      }

      where.createdAt = createdAt;
    }

    const tickets = await prisma.ticket.findMany({
      where,
      include: ticketRelations,
      orderBy: [{ status: "asc" }, { priority: "asc" }, { createdAt: "asc" }],
    });

    return res.status(200).json({
      total: tickets.length,
      tickets,
    });
  } catch (error) {
    console.error("ADMIN TICKETS ERROR:", error);

    return res.status(500).json({
      message: "Failed to load tickets",
    });
  }
};

// GET /admin/tickets/:ticketId
export const getAdminTicketDetails = async (req, res) => {
  try {
    const { ticketId } = req.params;

    const ticket = await prisma.ticket.findUnique({
      where: { ticketId },
      include: {
        ...ticketRelations,
        messages: {
          orderBy: { createdAt: "asc" },
        },
        notes: {
          orderBy: { createdAt: "asc" },
          include: {
            admin: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
      },
    });

    if (!ticket) {
      return res.status(404).json({
        message: "Ticket not found",
      });
    }

    return res.status(200).json({ ticket });
  } catch (error) {
    console.error("GET ADMIN TICKET DETAILS ERROR:", error);

    return res.status(500).json({
      message: "Failed to load ticket details",
    });
  }
};

// PATCH /admin/tickets/:ticketId
export const updateAdminTicket = async (req, res) => {
  try {
    const { ticketId } = req.params;
    const { status, category, priority } = req.body;

    const data = {};

    if (status !== undefined) {
      if (!VALID_STATUSES.includes(status)) {
        return res.status(400).json({
          message: "Invalid ticket status",
        });
      }

      data.status = status;
    }

    if (category !== undefined) {
      if (!VALID_CATEGORIES.includes(category)) {
        return res.status(400).json({
          message: "Invalid ticket category",
        });
      }

      data.category = category;
    }

    if (priority !== undefined) {
      if (!VALID_PRIORITIES.includes(priority)) {
        return res.status(400).json({
          message: "Invalid ticket priority",
        });
      }

      data.priority = priority;
    }

    if (Object.keys(data).length === 0) {
      return res.status(400).json({
        message: "Provide a status, category, or priority to update",
      });
    }

    const updatedTicket = await prisma.ticket.update({
      where: { ticketId },
      data,
      include: {
        ...ticketRelations,
        author: {
          select: {
            id: true,
            userId: true,
            authorId: true,
            name: true,
            email: true,
          },
        },
      },
    });

    const io = getIO();

    io.to("admins").emit("ticket:updated", updatedTicket);

    io.to(`author:${updatedTicket.author.userId}`).emit(
      "ticket:updated",
      updatedTicket,
    );

    io.to(`ticket:${updatedTicket.id}`).emit("ticket:updated", updatedTicket);

    return res.status(200).json({
      message: "Ticket updated successfully",
      ticket: updatedTicket,
    });
  } catch (error) {
    console.error("UPDATE ADMIN TICKET ERROR:", error);

    if (error.code === "P2025") {
      return res.status(404).json({
        message: "Ticket not found",
      });
    }

    return res.status(500).json({
      message: "Failed to update ticket",
    });
  }
};

// POST /admin/tickets/:ticketId/ai-draft
export const generateAdminTicketDraft = async (req, res) => {
  try {
    const { ticketId } = req.params;

    const ticket = await prisma.ticket.findUnique({
      where: { ticketId },
      include: {
        messages: {
          orderBy: { createdAt: "asc" },
        },
      },
    });

    if (!ticket) {
      return res.status(404).json({
        message: "Ticket not found",
      });
    }

    const draft = await generateResponseDraft({
      subject: ticket.subject,
      description: ticket.description,
      category: ticket.category,
      priority: ticket.priority,
      messages: ticket.messages,
      bookContext: null,
    });

    const updatedTicket = await prisma.ticket.update({
      where: { ticketId },
      data: { aiResponseDraft: draft },
    });

    // Keep the AI draft visible to admins only.
    getIO().to("admins").emit("ticket:ai-draft-generated", {
      ticketId: updatedTicket.ticketId,
      aiResponseDraft: updatedTicket.aiResponseDraft,
    });

    return res.status(200).json({
      message: "AI response draft generated successfully",
      draft: updatedTicket.aiResponseDraft,
    });
  } catch (error) {
    console.error("GENERATE AI DRAFT ERROR:", error);

    return res.status(502).json({
      message: "Failed to generate AI response draft. Please try again.",
    });
  }
};
