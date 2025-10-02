import {markMessagesDelivered } from "../DBservices/chatservices";
import {markMessagesRead } from "../DBservices/chatservices";
import { getIO } from "../../Config/socketserver";
import { CustomSocket } from "../types/socket";

export const handleread= async(messageIds: string[],socket:CustomSocket,senderId: string) => {
  const { id: userId, role } = socket.user;
  const io = getIO();

  await markMessagesRead(messageIds, userId);

  messageIds.forEach((id) => {
    if (role === "user") {
      io.to("admin_room").emit("message_status", {
        messageId: id,
        status: "read",
        userId,
      });
    } else if (role === "admin") {
      if (senderId) {
        io.to(senderId).emit("message_status", {
          messageId: id,
          status: "read",
        });
      }
    }
  });
};

export const handledelivered= async(messageIds: string[],socket:CustomSocket,senderId: string) => {
  const { id: userId, role } = socket.user;
  const io = getIO();

  await markMessagesDelivered(messageIds, userId);

  messageIds.forEach((id) => {
    if (role === "user") {
      io.to("admin_room").emit("message_status", {
        messageId: id,
        status: "delivered",
        userId,
      });
    } else if (role === "admin") {
      if (senderId) {
        io.to(senderId).emit("message_status", {
          messageId: id,
          status: "delivered",
        });
      }
    }
  });
};
