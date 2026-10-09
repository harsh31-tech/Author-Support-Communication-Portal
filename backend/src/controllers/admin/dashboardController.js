import prisma from "../../lib/prisma.js";

export const getAdminDashboard = async (req, res) => {
  try {
    const [
      totalTickets,
      openTickets,
      inProgressTickets,
      resolvedTickets,
      highPriorityTickets,
      totalAuthors,
      totalBooks,
      urgentTickets,
      priorityBreakdown,
      categoryBreakdown,
    ] = await Promise.all([
      prisma.ticket.count(),

      prisma.ticket.count({
        where: { status: "OPEN" },
      }),

      prisma.ticket.count({
        where: { status: "IN_PROGRESS" },
      }),

      prisma.ticket.count({
        where: { status: "RESOLVED" },
      }),

      prisma.ticket.count({
        where: {
          priority: { in: ["CRITICAL", "HIGH"] },
          status: { notIn: ["RESOLVED", "CLOSED"] },
        },
      }),

      prisma.author.count(),
      prisma.book.count(),

      prisma.ticket.findMany({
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
      }),

      prisma.ticket.groupBy({
        by: ["priority"],
        _count: { _all: true },
      }),

      prisma.ticket.groupBy({
        by: ["category"],
        _count: { _all: true },
      }),
    ]);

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
