import { User } from "../../models/user.model";
import { IChat,ChatModel } from "../../models/chat.model";

interface ChatHistoryResult {
  chats: IChat[];
//   adminId: string;
}

export const fetchAndMarkChatHistory = async (userId: string): Promise<ChatHistoryResult> => {
  try {
    // Fetch admin from DB
    const admin = await User.findOne({ role: "admin" });
    if (!admin) throw new Error("Admin not found");
    const adminId = admin._id.toString();

    // Fetch chat history between admin and the user
    const chats = await ChatModel.find({
      $or: [
        { from: adminId, to: userId },
        { from: userId, to: adminId },
      ],
    }).sort({ timestamp: 1 });

    // Mark all 'sent' messages from user -> admin as 'delivered'
    await ChatModel.updateMany(
      { from: userId, to: adminId, status: "sent" },
      { $set: { status: "delivered" } }
    );

    // Mark all 'sent' messages from admin -> user as 'delivered'
    await ChatModel.updateMany(
      { from: adminId, to: userId, status: "sent" },
      { $set: { status: "delivered" } }
    );

    return { chats };
  } catch (err) {
    console.error("Error fetching and updating chat history:", err);
    throw err;
  }
};
