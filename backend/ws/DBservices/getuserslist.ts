import { UserStatus } from "../../models/userstatus.model";
import { CustomSocket } from "../types/socket";

/**
 * Returns list of online users relevant to the requester
 * - user  -> list of online admins
 * - admin -> list of online users
 */
export const handleList = async (
  socket: CustomSocket
): Promise<object[] | null> => {
  const { role } = socket.user;


  // USER GET ONLINE ADMINS
  
  if (role === "Client") {
    const adminList = await UserStatus.find({ online: true })
      .populate({
        path: "userId",
        select: "fullName email role",
        match: { role: "admin" },
      })
      .lean();

    const filtered = adminList.filter(
      (u) => u.userId !== null
    );

    return filtered.length > 0 ? filtered : null;
  }

  // ADMIN GET ONLINE USERS
 
  const userList = await UserStatus.find({ online: true })
    .populate({
      path: "userId",
      select: "fullName email role",
      match: { role: "user" },
    })
    .lean();

  const filtered = userList.filter(
    (u) => u.userId !== null
  );

  return filtered.length > 0 ? filtered : null;
};
