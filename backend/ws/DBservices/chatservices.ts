import { ChatModel, IChat } from "../../models/chat.model";
import { ConnectionData, CustomSocket } from "../types/socket";
import { Types } from "mongoose";


//  Create Chat Message

export const createChat = async (
  socket: CustomSocket,
  data: ConnectionData
): Promise<IChat | null> => {
  try {
    if (!socket.user) {
      throw new Error("Socket user not found");
    }

    const senderRole = socket.user.role; 
    const receiverRole = senderRole === "Client" ? "Admin" : "Client";

    const chat = await ChatModel.create({
      queryId: new Types.ObjectId(data.queryId),

      senderId: socket.user.id,
      senderRole,

      receiverId: new Types.ObjectId(data.receiverId),
      receiverRole,

      message: data.message || null,
      media: data.media || null,
      mediaType: data.mediaType || null,

      status: "sent",
    });

    return chat;
  } catch (err) {
    console.error("createChat error:", err);
    return null;
  }
};


  //  Mark Messages as READ

export const markMessagesRead = async (
  messageIds: string[],
  userId: string
) => {
  await ChatModel.updateMany(
    {
      _id: { $in: messageIds },
      receiverId: new Types.ObjectId(userId),
      status: { $ne: "read" },
    },
    {
      status: "read",
      seenAt: new Date(),
    }
  );
};


  // Mark Messages as DELIVERED

export const markMessagesDelivered = async (
  messageIds: string[],
  userId: string
) => {
  await ChatModel.updateMany(
    {
      _id: { $in: messageIds },
      receiverId: new Types.ObjectId(userId),
      status: "sent",
    },
    {
      status: "delivered",
    }
  );
};
