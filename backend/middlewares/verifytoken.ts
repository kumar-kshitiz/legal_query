import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export interface AuthRequest extends Request {
  user?: any;
}

export const verifyjwtToken = (
  token: string
): string | jwt.JwtPayload | null => {
  try {
    const decoded = jwt.verify(token,process.env.JWT_SECRET);
    return decoded;
  } catch (err) {
    console.error("JWT verify error:", err.name, err.message);
    return null;
  }
};

export const verifyToken = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const token = req.cookies?.token;
    console.log(token);
    if (!token) {
      return res
        .status(401)
        .json({ message: "Unauthorized: No token provided" });
    }

    const decoded = verifyjwtToken(token);
    if (!decoded) {
      return res.status(403).json({ message: "Invalid or expired token" });
    }

    req.user = decoded; // attach decoded user info to request
    next();
  } catch (err: any) {
    console.error("JWT verify error:", err.name, err.message);
    return null;
  }
};
