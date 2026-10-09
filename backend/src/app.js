import express from "express";
import authRoute from "./routes/authRoute.js";
import authorRoute from "./routes/authorRoute.js";
import ticketRoute from "./routes/ticketRoute.js";
import adminRoutes from "./routes/adminRoute.js"
import cors from "cors";
const app = express();

app.use(
  cors({
    origin: "https://author-support-communication-portal-dusky.vercel.app/",
  }),
);

app.use(express.json());

app.use("/api/auth", authRoute);

app.use("/api/author", authorRoute);

app.use("/api/author/tickets", ticketRoute);

app.use("/api/admin", adminRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "author support api is running",
  });
});

export default app;
