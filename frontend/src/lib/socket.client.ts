import { io, Socket } from "socket.io-client";

let socket: Socket | null = null;

export const connectSocket = (token?: string) => {
  if (socket) return socket;
  try {
    socket = io("http://localhost:3000", {
      path: "/socket.io",
      transports: ["websocket"],
      auth: { token },
      withCredentials: true,
      autoConnect: true,
    });

    socket.on("connect", () => {
      // connected
    });

    socket.on("connect_error", (err) => {
      console.error("Socket connect error:", err);
    });

    socket.on("error", (err) => {
      console.error("Socket error:", err);
    });

    return socket;
  } catch (err) {
    console.error("Failed to create socket:", err);
    return null as any;
  }
};

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};

export const getSocket = (): Socket | null => socket;

export const sendChat = (payload: { to: string; text: string; tempId?: string }) => {
  try {
    if (!socket) throw new Error("Socket not connected");
    socket.emit("chat", payload);
    return true;
  } catch (err) {
    console.error("Failed to send chat:", err);
    return false;
  }
};

export const emitDelivered = (messageIds: string[], senderId?: string) => {
  try {
    if (!socket) throw new Error("Socket not connected");
    socket.emit("delivered", messageIds, senderId);
    return true;
  } catch (err) {
    console.error("Failed to emit delivered:", err);
    return false;
  }
};

export const emitRead = (messageIds: string[], senderId?: string) => {
  try {
    if (!socket) throw new Error("Socket not connected");
    socket.emit("read", messageIds, senderId);
    return true;
  } catch (err) {
    console.error("Failed to emit read:", err);
    return false;
  }
};

export const joinRoom = () => {
  if (!socket) return;
  socket.emit("join");
};

export default {
  connectSocket,
  disconnectSocket,
  getSocket,
  sendChat,
  emitDelivered,
  emitRead,
  joinRoom,
};
