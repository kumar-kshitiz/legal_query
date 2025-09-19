import { UserStatus } from "../../models/userstatus.model";
import { CustomSocket } from "../types/socket";

export const handlelist = async (
  socket: CustomSocket
): Promise<object[] | null> => {
  const user = socket.user;

  if (user.role === "user") return null;

  const userlist = await UserStatus.find({ online: true })
    .populate("userId", "fullName email"); 

  return userlist;
};
