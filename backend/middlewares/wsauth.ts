import { verifyjwtToken } from "./verifytoken";
import { Socket } from "socket.io";

interface AuthenticatedSocket extends Socket {
    user?: any;
}

interface VerifyAuthNextFunction {
    (err?: Error): void;
}

const verifyauth = (
    socket: AuthenticatedSocket,
    next: VerifyAuthNextFunction
) => {
    const token = socket.handshake.auth?.token;
    if (!token) return next(new Error("Unauthorized:No token provided"));

    try {
        const decoded = verifyjwtToken(token);
        socket.user = decoded;
        next();
    } catch (err) {
        next(new Error("Invalid token"));
    }
};

  export default verifyauth;