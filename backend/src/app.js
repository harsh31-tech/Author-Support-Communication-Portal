import express from "express";
import authRoute from "./routes/authRoute.js";
import cors from "cors";
const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.use(express.json());

app.use("/api/auth", authRoute);

app.get("/", (req, res) => {
  res.json({
    message: "author support api is running",
  });
});

export default app;
