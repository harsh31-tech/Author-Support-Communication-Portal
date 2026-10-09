
import { Server } from "socket.io";
import jwt from "jsonwebtoken";
import prisma from "./prisma.js";

let io;

export const initializeSocket = (httpServer) => {
  const allowedOrigins = [
    process.env.FRONTEND_URL,
    "https://author-support-communication-portal-dusky.vercel.app",
  ].filter(Boolean);

  io = new Server(httpServer, {
    cors: {
      origin: allowedOrigins,
      methods: ["GET", "POST", "PATCH"],
    },
  });

  // Authenticate every socket connection.
  io.use((socket, next) => {
    try {
      const token = socket.handshake.auth?.token;

      if (!token) {
        return next(new Error("Authentication required"));
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      if (!decoded.userId || !decoded.role) {
        return next(new Error("Invalid token payload"));
      }

      socket.data.user = decoded;
      next();
    } catch {
      next(new Error("Invalid or expired token"));
    }
  });

  io.on("connection", (socket) => {
    const user = socket.data.user;

    console.log(`Socket connected: ${user.role} (${user.userId})`);

    // Join the appropriate role-based room.
    if (user.role === "ADMIN") {
      socket.join("admins");
    }

    if (user.role === "AUTHOR") {
      socket.join(`author:${user.userId}`);
    }

    // Join an individual ticket conversation only when authorized.
    socket.on("ticket:join", async (ticketId, callback) => {
      try {
        if (typeof ticketId !== "string" || !ticketId.trim()) {
          return callback?.({
            ok: false,
            message: "Valid ticket ID is required",
          });
        }

        const ticket = await prisma.ticket.findUnique({
          where: { id: ticketId },
          select: {
            id: true,
            author: {
              select: {
                userId: true,
              },
            },
          },
        });

        if (!ticket) {
          return callback?.({
            ok: false,
            message: "Ticket not found",
          });
        }

        const isAdmin = user.role === "ADMIN";
        const isOwner = ticket.author.userId === user.userId;

        if (!isAdmin && !isOwner) {
          return callback?.({
            ok: false,
            message: "You cannot access this ticket",
          });
        }

        socket.join(`ticket:${ticket.id}`);

        callback?.({ ok: true });
      } catch (error) {
        console.error("SOCKET TICKET JOIN ERROR:", error);

        callback?.({
          ok: false,
          message: "Unable to join ticket conversation",
        });
      }
    });

    socket.on("disconnect", () => {
      console.log(`Socket disconnected: ${user.userId}`);
    });
  });

  return io;
};

export const getIO = () => {
  if (!io) {
    throw new Error("Socket.IO has not been initialized");
  }

  return io;
};