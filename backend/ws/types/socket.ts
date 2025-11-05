import { Socket } from "socket.io";

export interface CustomSocket extends Socket {
  user: { id: string; email?: string;role?:string };
}

export interface ConnectionData {
    to: string;
    text: string;
    tempId:string;
}
