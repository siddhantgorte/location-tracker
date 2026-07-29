import { Socket } from "socket.io";
import { verifyToken } from "@clerk/backend";

import env from "../../common/config/env.js";
import ApiError from "../../common/utils/api-error.js";

export const socketAuthMiddleware = async (
  socket: Socket,
  next: (err?: Error) => void
) => {
  try {
    const token = socket.handshake.auth.token;

    if (!token) {
      throw ApiError.unauthorized("Authentication token missing");
    }

    const payload = await verifyToken(token, {
      secretKey: env.CLERK_SECRET_KEY,
    });

    if (!payload.sub) {
      throw ApiError.unauthorized("Invalid token");
    }

    socket.data.userId = payload.sub;

    next();

  } catch (error) {
    next(new Error("Unauthorized socket connection"));
  }
};