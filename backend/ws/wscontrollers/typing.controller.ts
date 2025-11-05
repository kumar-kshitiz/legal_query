import { getIO } from "../../Config/socketserver";
import { CustomSocket } from "../types/socket";

export const handletyping=( socket:CustomSocket, receiverId:string )=>{
    const io=getIO();
    if(socket.user.role=='admin'){
    io.to(receiverId).emit("typing", { writingStatus:'typing' });
    }
    if(socket.user.role=='user'){
        io.to('admin_room').emit("typing",{writingStatus:'typing',userID:receiverId});
    }
}

export const handlestoptyping=( socket:CustomSocket, receiverId:string )=>{
    const io=getIO();
    if(socket.user.role=='admin'){
    io.to(receiverId).emit("stop_typing", { writingStatus:'stop_typing' });
    }
    if(socket.user.role=='user'){
        io.to('admin_room').emit("stop_typing",{writingStatus:'stop_typing',userID:receiverId});
    }
}