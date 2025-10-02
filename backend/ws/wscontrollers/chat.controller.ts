import { createChat } from "../DBservices/chatservices";
import { getIO } from "../../Config/socketserver";
import { CustomSocket, ConnectionData } from "../types/socket";


export const handleChat = async (
  socket: CustomSocket,
  data: ConnectionData
): Promise<void> => {
  try {
    const chat = await createChat(socket, data);
    const io = getIO();
    io.to(data.to).emit("chat", {
      from: socket.user.id,
      text: data.text,
      messageId: chat._id,
      timestamp: chat.timestamp,
    });

    socket.emit("status_update", { messageId: chat._id, status: "sent" });
  } catch (err) {
    console.log("error happened: ", err);
  }
};
