import express from "express";
import authRoute from "./routes/authRoute.js";
const app = express();

app.use(express.json());

app.use("/api/auth", authRoute);

app.get("/", (req, res) => {
  res.json({
    message: "author support api is running",
  });
});

export default app;
