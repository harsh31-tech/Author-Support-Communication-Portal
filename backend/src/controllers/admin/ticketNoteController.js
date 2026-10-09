import prisma from "../../lib/prisma.js";

// POST /admin/tickets/:ticketId/notes
export const createTicketNote = async (req, res) => {
  try {
    const { ticketId } = req.params;
    const { note } = req.body;
    const adminId = req.user.userId;

    if (typeof note !== "string" || !note.trim()) {
      return res.status(400).json({
        message: "Internal note is required",
      });
    }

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
