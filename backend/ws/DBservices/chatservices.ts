import { ChatModel } from "../../models/chat.model";
import { ConnectionData, CustomSocket } from "../types/socket";
import { IChat } from "../../models/chat.model";

export const createChat = async (socket:CustomSocket, data:ConnectionData): Promise<IChat>|null => {
     try {
         const chat = await ChatModel.create({
                from: socket.user.id,
                to: data.to,
                message: data.text,
            });
            return chat;
     }
     catch(err){
        console.log("err happened: ",err);
        return null;
     }
}

export const markMessagesRead = async (messageIds: string[], userId: string) => {
  await ChatModel.updateMany(
    { _id: { $in: messageIds }, to: userId, status:'sent' },
    { status: "read" }
  );
};

export const markMessagesDelivered = async (messageIds: string[], userId: string) => {
  await ChatModel.updateMany(
    { _id: { $in: messageIds }, to: userId,status:'sent' },
    { status: "delivered" }
  );
};