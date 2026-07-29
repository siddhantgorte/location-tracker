import { io, Socket } from "socket.io-client";

let socket: Socket | null = null;

export const connectSocket = async (token: string): Promise<Socket> => {
  if (socket?.connected) {
    return socket;
  }

  socket = io("http://localhost:5000", {
    auth: {
      token,
    },
    transports: ["websocket"],
  });

  socket.on("connect", () => {
    console.log("✅ Socket connected:", socket?.id);
  });

  socket.on("disconnect", (reason) => {
    console.log("❌ Socket disconnected:", reason);
  });

  socket.on("connect_error", (error) => {
    console.error(error.message);
  });

  return socket;
};

export const getSocket = (): Socket => {
  if (!socket) {
    throw new Error("Socket not initialized");
  }

  return socket;
};

export const disconnectSocket = (): void => {
  socket?.disconnect();
  socket = null;
};