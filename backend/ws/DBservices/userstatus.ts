import { Types } from "mongoose";
import { UserStatus } from "../../models/userstatus.model";

  //  Mark User Online

export const updateOnlineStatus = async (userId: string) => {
  await UserStatus.findOneAndUpdate(
    { userId: new Types.ObjectId(userId) },
    {
      online: true,
      lastSeen: null,
    },
    {
      upsert: true,
      new: true,
    }
  );
};


  //  Mark User Offline

export const updateOfflineStatus = async (userId: string) => {
  await UserStatus.findOneAndUpdate(
    { userId: new Types.ObjectId(userId) },
    {
      online: false,
      lastSeen: new Date(),
    },
    {
      upsert: true,
      new: true,
    }
  );
};
