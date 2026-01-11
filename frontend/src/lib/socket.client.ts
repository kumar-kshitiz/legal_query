import { io, Socket } from "socket.io-client";

const SOCKET_URL =
  import.meta.env.VITE_SOCKET_URL || "http://localhost:3000/";

let socket: Socket | null = null;


  // Get singleton socket instance
 
export const getSocket = (): Socket => {
  if (socket) return socket;

  socket = io(SOCKET_URL, {
    withCredentials: true,     // cookie-based auth
    transports: ["websocket"],
    autoConnect: false,        // IMPORTANT
    reconnection: true,
    reconnectionAttempts: 5,
    reconnectionDelay: 1000,
  });

  return socket;
};


  // Connect socket explicitly 
 
export const connectSocket = () => {
  const s = getSocket();
  if (!s.connected) {
    s.connect();
    s.emit("connect_user");   // backend expects this
  }
};


  // Disconnect  
 
export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
  }
};
