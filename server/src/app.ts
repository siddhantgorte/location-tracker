import express, { type Express } from "express";
import cors from "cors";
import errorHandler from "./common/middleware/error.middleware.js";
import { clerkMiddleware } from "@clerk/express";
import authRoutes from "./modules/auth/auth.routes.js";

const app: Express = express();

// Global Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(clerkMiddleware());

// Health Check Route
app.get("/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "TrackSphere API is running.",
  });
});

app.use("/api/v1/auth", authRoutes);

app.use(errorHandler);

export default app;