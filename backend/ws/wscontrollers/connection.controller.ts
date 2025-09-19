import { fetchAndMarkChatHistory } from "../DBservices/historyservices";
import { CustomSocket } from "../types/socket";
import { handleofflinestatus, handleonlinestatus } from "./status.controller";

type User = { role: string; id: string; email: string };

export const handlejoin = async (socket: CustomSocket): Promise<User> => {
  const user = (await handleonlinestatus(socket)) as User;
  if (user.role == "user") {
    const chats = await fetchAndMarkChatHistory(user.id);
    socket.emit("chat_history", {
      chats,
    });
  }
  return user;
};

export const handledisableconnection = (socket: CustomSocket) => {
  handleofflinestatus(socket);
};
