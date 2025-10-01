import { Server } from "socket.io";
import verifyauth from "../middlewares/wsauth";
import handleConnection from "./wsevents/connectionhandler";
import { CustomSocket } from "./types/socket";

let io: Server;
export const setupChatSocket = (httpServer: any): Server => {
  io = new Server(httpServer, {
    path: "/socket.io",
    cors: { origin: "*" },
  });

  io.on("new_namespace", (namespace) => {
  namespace.use(verifyauth);
  });

  io.on("connection", (socket: CustomSocket) => {
    handleConnection(socket);
  });

  return io;
};

export const getIO = (): Server => {
  if (!io) {
    throw new Error("Socket.io not initialized yet!");
  }
  return io;
};
