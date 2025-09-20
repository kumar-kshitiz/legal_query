

import http from 'http'
import {setupChatSocket} from '../ws/socketsetup'
import app from './app'

const server=http.createServer(app);

setupChatSocket(server);

server.listen(3000,()=>{
    console.log("Server is running on 3000");
});





