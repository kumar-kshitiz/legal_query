 import { fetchAndMarkChatHistory } from "../DBservices/historyservices";
import { getIO } from "../../Config/socketserver";
 
export const userhistory = async (userID: string) => {
    try {
      const io = getIO();
      const chats = await fetchAndMarkChatHistory(userID);
      io.to('admin_room').emit("chat_history", { chats });
    } catch (err) {
      console.error("Error fetching chat history:", err);
      const io = getIO();
      io.to('admin_room').emit("error", { message: "Failed to fetch chat history" });
    }
};