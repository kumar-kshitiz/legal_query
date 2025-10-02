import { Server } from "socket.io";
import verifyauth from "../middlewares/wsauth";
import handleConnection from "../ws/wsevents/connectionhandler";
import { CustomSocket } from "../ws/types/socket";
import { handlelist } from "../ws/DBservices/getuserslist";

let io: Server;
export const setupChatSocket = (httpServer: any): Server => {
  io = new Server(httpServer, {
    path: "/socket.io",
    cors:{
      origin: ["http://localhost:8080", "http://localhost:5173"],
      methods: ["GET", "POST", "PUT", "DELETE"],
      credentials: true
    },
  });

  io.use(verifyauth);
  io.on("connection", async (socket: CustomSocket) => {
    const list = await handlelist(socket);
    io.emit('online_users',list);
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
