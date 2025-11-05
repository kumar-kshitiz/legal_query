import { CustomSocket, ConnectionData } from "../types/socket";
import { handleChat } from "../wscontrollers/chat.controller";
import {
  handletyping,
  handlestoptyping,
} from "../wscontrollers/typing.controller";
import {
  handlejoin,
  handledisableconnection,
} from "../wscontrollers/connection.controller";
import { handleread,handledelivered } from "../wscontrollers/messagestatus.controller";
import { userhistory } from "../wscontrollers/history.controller";
import { User } from "../../models/user.model";
import { handlelist } from "../DBservices/getuserslist";

const handleConnection = (socket: CustomSocket) => {
  let user: any;
  socket.on("join", async () => {
    user = await handlejoin(socket);
    const list = await handlelist(socket);
    socket.emit('online_users',list);
  });

  if (!user) return;

  socket.on("chat", async (data: ConnectionData) => {
    if(socket.user.role=='user'){
      const admin = await User.findOne({ role: "admin" });
      data.to=admin._id.toString()
    }
    handleChat(socket, data);
  });

  socket.on("delivered", (messageIds: string[],senderId:string) => {
    handledelivered(messageIds, socket, senderId);
  });

  socket.on("read", (messageIds: string[],senderId:string) => {
    handleread(messageIds, socket, senderId);
  });

  socket.on("typing", ( receiverId ) => {
    handletyping( socket, receiverId );
  });

  socket.on("stop_typing", (receiverId) => {
    handlestoptyping(socket,receiverId);
  });

  socket.on("fetch_history", async (userID: string) => {
        await userhistory(userID);
  });

  socket.on("disconnect", () => {
    handledisableconnection(socket);
  });
};

export default handleConnection;
