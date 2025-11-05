import { UserStatus } from "../../models/userstatus.model";
import { CustomSocket } from "../types/socket";

export const handlelist = async (
  socket: CustomSocket
): Promise<object[] | null> => {
  const user = socket.user;

   if (user.role === "user") {
    const adminList = (await UserStatus.find({ online: true })
      .populate({
        path: "userId",
        select:"role",
        match: { role: "admin" }, 
      }))
      .filter(u => u.userId !== null);

    return adminList.length > 0 ? adminList : null;
  }

  const userlist = await UserStatus.find({ online: true })
    .populate("userId", "fullName email"); 

  return userlist;
};
