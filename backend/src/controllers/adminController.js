import prisma from "../lib/prisma.js";
import { getIO } from "../lib/socket.js";

export const getAdminDashboard = async (req, res) => {
  try {
    const totalTickets = await prisma.ticket.count();

    const openTickets = await prisma.ticket.count({
      where: { status: "OPEN" },
    });

    const inProgressTickets = await prisma.ticket.count({
      where: { status: "IN_PROGRESS" },
    });

    const resolvedTickets = await prisma.ticket.count({
      where: { status: "RESOLVED" },
    });

    const highPriorityTickets = await prisma.ticket.count({
      where: {
        priority: { in: ["CRITICAL", "HIGH"] },
        status: { notIn: ["RESOLVED", "CLOSED"] },
      },
    });

    const totalAuthors = await prisma.author.count();
    const totalBooks = await prisma.book.count();

    const urgentTickets = await prisma.ticket.findMany({
      where: {
        priority: { in: ["CRITICAL", "HIGH"] },
        status: { notIn: ["RESOLVED", "CLOSED"] },
      },
      include: {
        author: {
          select: {
            id: true,
            authorId: true,
            name: true,
          },
        },
        book: {
          select: {
            id: true,
            bookId: true,
            title: true,
          },
        },
      },
      orderBy: { createdAt: "asc" },
      take: 5,
    });

    const priorityBreakdown = await prisma.ticket.groupBy({
      by: ["priority"],
      _count: { _all: true },
    });

    const categoryBreakdown = await prisma.ticket.groupBy({
      by: ["category"],
      _count: { _all: true },
    });

    return res.status(200).json({
      stats: {
        totalTickets,
        openTickets,
        inProgressTickets,
        resolvedTickets,
        highPriorityTickets,
        totalAuthors,
        totalBooks,
      },
      priorityBreakdown,
      categoryBreakdown,
      urgentTickets,
    });
  } catch (error) {
    console.error("ADMIN DASHBOARD ERROR:", error);

    return res.status(500).json({
      message: "Failed to load admin dashboard",
    });
  }
};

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

    const validStatuses = ["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"];

    const validCategories = [
      "ROYALTY_PAYMENTS",
      "ISBN_METADATA",
      "PRINTING_QUALITY",
      "DISTRIBUTION_AVAILABILITY",
      "BOOK_STATUS_PRODUCTION",
      "GENERAL_INQUIRY",
    ];

    const validPriorities = ["CRITICAL", "HIGH", "MEDIUM", "LOW"];

    if (status && !validStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid ticket status",
      });
    }

    if (category && !validCategories.includes(category)) {
      return res.status(400).json({
        message: "Invalid ticket category",
      });
    }

    if (priority && !validPriorities.includes(priority)) {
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
      include: {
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
      },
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

// Update ticket status, category, and/or priority.
export const updateAdminTicket = async (req, res) => {
  try {
    const { ticketId } = req.params;
    const { status, category, priority } = req.body;

    const allowedStatuses = ["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"];

    const allowedCategories = [
      "ROYALTY_PAYMENTS",
      "ISBN_METADATA",
      "PRINTING_QUALITY",
      "DISTRIBUTION_AVAILABILITY",
      "BOOK_STATUS_PRODUCTION",
      "GENERAL_INQUIRY",
    ];

    const allowedPriorities = ["CRITICAL", "HIGH", "MEDIUM", "LOW"];

    const data = {};

    if (status !== undefined) {
      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
          message: "Invalid ticket status",
        });
      }

      data.status = status;
    }

    if (category !== undefined) {
      if (!allowedCategories.includes(category)) {
        return res.status(400).json({
          message: "Invalid ticket category",
        });
      }

      data.category = category;
    }

    if (priority !== undefined) {
      if (!allowedPriorities.includes(priority)) {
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
      // The URL must contain the public ticketId field.
      where: { ticketId },
      data,
      include: {
        author: {
          select: {
            id: true,
            userId: true,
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
      },
    });
    // Emit only after PostgreSQL successfully saves the update.
    const io = getIO();

    // Refresh the admin queue.
    io.to("admins").emit("ticket:updated", updatedTicket);

    // Notify the ticket's author across their open pages.
    io.to(`author:${updatedTicket.author.userId}`).emit(
      "ticket:updated",
      updatedTicket,
    );

    // Update clients viewing this specific ticket.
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

export const getAdminTicketDetails = async (req, res) => {
  try {
    const { ticketId } = req.params;

    const ticket = await prisma.ticket.findUnique({
      where: { ticketId },
      include: {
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
        messages: {
          orderBy: { createdAt: "asc" },
        },
        notes: {
          orderBy: { createdAt: "asc" },
          include: {
            admin: {
              select: { id: true, name: true },
            },
          },
        },
      },
    });

    if (!ticket) {
      return res.status(404).json({ message: "Ticket not found" });
    }

    return res.status(200).json({ ticket });
  } catch (error) {
    console.error("GET ADMIN TICKET DETAILS ERROR:", error);

    return res.status(500).json({
      message: "Failed to load ticket details",
    });
  }
};

export const createTicketNote = async (req, res) => {
  try {
    const { ticketId } = req.params;
    const { note } = req.body;
    const adminId = req.user.userId;

    // Validate note
    if (typeof note !== "string" || !note.trim()) {
      return res.status(400).json({
        message: "Internal note is required",
      });
    }

    // Find ticket using its public ticket ID
    const ticket = await prisma.ticket.findUnique({
      where: { ticketId },
      select: {
        id: true,
        ticketId: true,
      },
    });

    if (!ticket) {
      return res.status(404).json({
        message: "Ticket not found",
      });
    }

    // Save the note in PostgreSQL
    const savedNote = await prisma.ticketNote.create({
      data: {
        note: note.trim(),
        ticketId: ticket.id,
        adminId,
      },
      include: {
        admin: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    return res.status(201).json({
      message: "Internal note added successfully",
      note: savedNote,
    });
  } catch (error) {
    console.error("CREATE INTERNAL NOTE ERROR:", error);

    return res.status(500).json({
      message: "Failed to create internal note",
    });
  }
};

