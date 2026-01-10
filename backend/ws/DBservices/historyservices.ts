import { Types } from "mongoose";
import { IChat, ChatModel } from "../../models/chat.model";

interface ChatHistoryResult {
  chats: IChat[];
}

/**
 * Fetch chat history for a query and mark messages as delivered
 * This works for BOTH admin & user
 */
export const fetchAndMarkChatHistory = async (
  queryId: string,
  currentUserId: string
): Promise<ChatHistoryResult> => {
  try {
    const queryObjectId = new Types.ObjectId(queryId);
    const userObjectId = new Types.ObjectId(currentUserId);


    // Fetch chat history

    const chats = await ChatModel.find({
      queryId: queryObjectId,
    })
      .sort({ createdAt: 1 })
      .lean();

      //  Mark messages as DELIVERED
      //  (messages sent to current user)

    await ChatModel.updateMany(
      {
        queryId: queryObjectId,
        receiverId: userObjectId,
        status: "sent",
      },
      {
        $set: { status: "delivered" },
      }
    );

    return { chats };
  } catch (err) {
    console.error("Error fetching chat history:", err);
    throw err;
  }
};
