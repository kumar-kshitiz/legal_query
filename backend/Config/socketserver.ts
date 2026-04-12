import { Server } from "socket.io";
import verifyauth from "../middlewares/wsauth";
import handleConnection from "../ws/wsevents/connectionhandler";
import { CustomSocket } from "../ws/types/socket";

let io: Server;
// export const setupChatSocket = (httpServer: any): Server => {
//   io = new Server(httpServer, {
//     path: "/socket.io",
//     cors:{
//       origin: [process.env.USER_FRONTEND_URL],
//       methods: ["GET", "POST", "PUT", "DELETE"],
//       credentials: true
//     },
//   });

//   io.use(verifyauth);
//   io.on("connection", async (socket: CustomSocket) => {
//     handleConnection(socket);
//   });

//   return io;
// };



export const setupChatSocket = (httpServer: any): Server => {
  io = new Server(httpServer, {
    path: "/socket.io",
    cors: {
      origin: (origin, callback) => {
        if (!origin) return callback(new Error("Origin header is required"));

        const allowedOrigins = [
          process.env.USER_FRONTEND_URL_1,
          process.env.USER_FRONTEND_URL_2,
          process.env.USER_FRONTEND_URL_3,
          process.env.USER_FRONTEND_URL_4,
          process.env.USER_FRONTEND_URL,
          process.env.ADMIN_FRONTEND_URL,
          // process.env.NODE_ENV === 'development'
          //   ? process.env.LOCALHOST_FRONTEND_URL
          //   : null,
        ].filter(Boolean);

        if (allowedOrigins.includes(origin)) {
          return callback(null, true);
        }

        console.error("❌ Socket blocked by CORS:", origin);
        return callback(new Error("Socket CORS blocked"));
      },
      credentials: true,
      methods: ["GET", "POST", "PUT", "DELETE"],
    },
  });

  io.use(verifyauth);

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
