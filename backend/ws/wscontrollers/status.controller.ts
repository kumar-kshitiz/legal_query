import { CustomSocket } from "../types/socket";
import { getIO } from "../../Config/socketserver";
import {
  updateOnlineStatus,
  updateOfflineStatus,
} from "../DBservices/userstatus";

export const handleonlinestatus = async (socket: CustomSocket): Promise<object> => {
  const io = getIO();
  const user = socket.user;
  if (user.role === "admin") {
    socket.join("admin_room");
    io.except("admin_room").emit("admin_status", { status: "online" });
  } else if (user.role === "user") {
    socket.join(user.id);
    io.to("admin_room").emit("user_status", {
      user_id: user.id,
      user_status: "online",
    });
  }
  await updateOnlineStatus(user.id);
  return user;
};

export const handleofflinestatus =async (socket: CustomSocket):Promise<void> => {
  const io = getIO();
  const user = socket.user;
  if (user.role === "user") {
    io.to("admin_room").emit("user_status", {
      user_id: user.id,
      user_status: "offline",
      lastSeen: Date.now(),
    });
  } else if (user.role === "admin") {
    io.except("admin_room").emit("admin_status", {
      status: "offline",
      lastSeen: Date.now(),
    });
  }
  await updateOfflineStatus(user.id);
};
