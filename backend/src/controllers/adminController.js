import prisma from "../lib/prisma.js";

export const getAdminDashboard = async (req, res) => {
  try {
    // 1. Get total tickets
    const totalTickets = await prisma.ticket.count();

    // 2. Get open tickets
    const openTickets = await prisma.ticket.count({
      where: {
        status: "OPEN",
      },
    });

    // 3. Get in-progress tickets
    const inProgressTickets = await prisma.ticket.count({
      where: {
        status: "IN_PROGRESS",
      },
    });

    // 4. Get resolved tickets
    const resolvedTickets = await prisma.ticket.count({
      where: {
        status: "RESOLVED",
      },
    });

    // 5. Get active high/critical priority tickets
    const highPriorityTickets = await prisma.ticket.count({
      where: {
        priority: {
          in: ["CRITICAL", "HIGH"],
        },
        status: {
          notIn: ["RESOLVED", "CLOSED"],
        },
      },
    });

    // 6. Get total authors
    const totalAuthors = await prisma.author.count();

    // 7. Get total books
    const totalBooks = await prisma.book.count();

    // 8. Get urgent unresolved tickets
    const urgentTickets = await prisma.ticket.findMany({
      where: {
        priority: {
          in: ["CRITICAL", "HIGH"],
        },
        status: {
          notIn: ["RESOLVED", "CLOSED"],
        },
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

      orderBy: {
        createdAt: "asc",
      },

      take: 5,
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

      urgentTickets,
    });
  } catch (error) {
    console.error("ADMIN DASHBOARD ERROR:", error);

    return res.status(500).json({
      message: "Failed to load admin dashboard",
    });
  }
};