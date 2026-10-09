import prisma from "../../lib/prisma.js";
import { getIO } from "../../lib/socket.js";

export const createTicket = async (req, res) => {
  try {
    const userId = req.user.userId;

    const { bookId, subject, description } = req.body;

    if (!subject || !description) {
      return res.status(400).json({
        message: "Subject and description are required",
      });
    }

    const author = await prisma.author.findUnique({
      where: {
        userId,
      },
    });

    if (!author) {
      return res.status(404).json({
        message: "Author profile not found",
      });
    }

    if (bookId) {
      const book = await prisma.book.findFirst({
        where: {
          id: bookId,
          authorId: author.id,
        },
      });

      if (!book) {
        return res.status(404).json({
          message: "Book not found",
        });
      }
    }

    const existingTicket = await prisma.ticket.findFirst({
      where: {
        authorId: author.id,
        bookId,
        status: {
          notIn: ["RESOLVED", "CLOSED"],
        },
      },
    });

    if (existingTicket) {
      return res.status(409).json({
        message: "This book already has an active support ticket.",
        ticketId: existingTicket.ticketId,
      });
    }

    const ticket = await prisma.ticket.create({
      data: {
        ticketId: `BL-${Date.now()}`,
        subject,
        description,
        authorId: author.id,
        bookId: bookId || null,
      },
      include: {
        book: true,
        messages: true,
      },
    });

    const io = getIO();

    io.to("admins").emit("ticket:created", ticket);

    io.to(`author:${userId}`).emit("ticket:created", ticket);

    return res.status(201).json({
      message: "Support ticket created successfully",
      ticket,
    });
  } catch (error) {
    console.error("CREATE TICKET ERROR:", error);

    return res.status(500).json({
      message: "Failed to create support ticket",
    });
  }
};

export const getAuthorTickets = async (req, res) => {
  try {
    const userId = req.user.userId;

    const author = await prisma.author.findUnique({
      where: {
        userId,
      },
    });

    if (!author) {
      return res.status(404).json({
        message: "Author profile not found",
      });
    }

    const tickets = await prisma.ticket.findMany({
      where: {
        authorId: author.id,
      },
      include: {
        book: {
          select: {
            id: true,
            bookId: true,
            title: true,
          },
        },
        messages: {
          orderBy: {
            createdAt: "asc",
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return res.status(200).json({
      tickets,
    });
  } catch (error) {
    console.error("GET AUTHOR TICKETS ERROR:", error);

    return res.status(500).json({
      message: "Failed to load tickets",
    });
  }
};

export const getAuthorTicket = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { ticketId } = req.params;

    const author = await prisma.author.findUnique({
      where: {
        userId,
      },
    });

    if (!author) {
      return res.status(404).json({
        message: "Author profile not found",
      });
    }

    const ticket = await prisma.ticket.findFirst({
      where: {
        ticketId,
        authorId: author.id,
      },
      include: {
        book: true,
        messages: {
          orderBy: {
            createdAt: "asc",
          },
        },
      },
    });

    if (!ticket) {
      return res.status(404).json({
        message: "Ticket not found",
      });
    }

    return res.status(200).json({
      ticket,
    });
  } catch (error) {
    console.error("GET AUTHOR TICKET ERROR:", error);

    return res.status(500).json({
      message: "Failed to load ticket",
    });
  }
};
