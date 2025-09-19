import { UserStatus } from "../../models/userstatus.model";

export const updateOnlineStatus = async (userId: string) => {
  await UserStatus.findOneAndUpdate(
    { userId },
    { online: true }, 
    { upsert: true, new: true } 
  );
};


export const updateOfflineStatus = async (userId: string) => {
  await UserStatus.findOneAndUpdate(
    { userId },
    { online: false, lastSeen: Date.now() },
    { upsert: true, new: true }
  );
};
