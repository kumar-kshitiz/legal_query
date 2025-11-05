import {io,Socket} from 'socket.io-client'

const SOCKET_URL=import.meta.env.VITE_API_URL|| 'https://localhost:3000';

let socket:Socket| null=null;

export const socketConnection=(): Socket =>{
    if(socket){
        return socket;
    }

    socket=io(SOCKET_URL, {
    auth: {
      token:localStorage.getItem('token')
    },
    transports: ['websocket', 'polling'],
    reconnection: true,
    reconnectionAttempts: 5,
    reconnectionDelay: 1000,
    autoConnect: true,
  })

  return socket;
}