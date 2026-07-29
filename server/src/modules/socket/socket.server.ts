import { Server } from "socket.io";
import { Server as HttpServer } from "http";

import { socketAuthMiddleware } from "./socket.middleware.js";
import { handleLocationUpdate } from "../location/location.controller.js";
import { getCurrentLocations, removeCurrentLocation } from "../location/location.service.js";
import { SOCKET_EVENTS } from "../../common/constants/socket-events.js";
import { findOrCreateUser } from "../user/user.service.js";
import { clerkClient } from "@clerk/express";

let io: Server;

export const initializeSocket = (httpServer: HttpServer): Server => {
  io = new Server(httpServer, {
    cors: {
      origin: "http://localhost:5173",
      credentials: true,
    },
  });

  io.use(socketAuthMiddleware);

  io.on("connection", async (socket) => {
    console.log(
      "Socket connected:",
      socket.id,
      "User:",
      socket.data.userId
    );
    const userId = socket.data.userId;
    const user = await clerkClient.users.getUser(userId);

    await findOrCreateUser({
      clerkId: user.id,
      email: user.emailAddresses[0].emailAddress,
      fullName: `${user.firstName ?? ""} ${user.lastName ?? ""}`,
      imageUrl: user.imageUrl,
    });

    const users = await getCurrentLocations();

    socket.emit(
      SOCKET_EVENTS.LOCATION_INITIAL,
      users
    );

    handleLocationUpdate(socket);

    socket.on("disconnect", async () => {
      console.log(
        "Socket disconnected:",
        socket.id,
        "User:",
        socket.data.userId
      );
      await removeCurrentLocation(socket.data.userId);

      io.emit(SOCKET_EVENTS.USER_OFFLINE, {
        userId: socket.data.userId,
      });
    });
  });

  return io;
};

export const getIO = (): Server => {
  if (!io) {
    throw new Error("Socket.IO not initialized");
  }

  return io;
};