import express, { type Express } from "express";
import cors from "cors";

const app: Express = express();

// Global Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health Check Route
app.get("/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "TrackSphere API is running.",
  });
});

export default app;