import express from "express";
import authRoute from "./routes/authRoute.js";
import authorRoute from "./routes/authorRoute.js";
import ticketRoute from "./routes/ticketRoute.js";
import cors from "cors";
const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.use(express.json());

app.use("/api/auth", authRoute);

app.use("/api/author", authorRoute);

app.use("/api/author/tickets", ticketRoute);

app.get("/", (req, res) => {
  res.json({
    message: "author support api is running",
  });
});

export default app;
