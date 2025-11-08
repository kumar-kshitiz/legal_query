import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export interface AuthRequest extends Request {
  user?: any;
}

export const verifyjwtToken = (
  token: string
): string | jwt.JwtPayload | null => {
  if (!process.env.JWT_SECRET) {
    console.error("JWT_SECRET not configured");
    return null;
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET as jwt.Secret);
    return decoded as string | jwt.JwtPayload;
  } catch (err: any) {
    // err might be undefined or not an Error in some environments
    const name = err && err.name ? err.name : "UnknownError";
    const message = err && err.message ? err.message : String(err);
    console.error("JWT verify error:", name, message);
    return null;
  }
};

export const verifyToken = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    // Support token coming from either Authorization header (Bearer) or cookie.
    const authHeader = req.headers?.authorization || req.get("authorization");
    let token: string | undefined;

    if (authHeader && typeof authHeader === "string" && authHeader.startsWith("Bearer ")) {
      token = authHeader.split(" ")[1];
    } else if (req.cookies && req.cookies.token) {
      token = req.cookies.token as string;
    }

    if (!token) {
      return res.status(401).json({ message: "Unauthorized: No token provided" });
    }

    const decoded = verifyjwtToken(token);
    if (!decoded) {
      return res.status(403).json({ message: "Invalid or expired token" });
    }

    req.user = decoded; // attach decoded user info to request
    next();
  } catch (err: any) {
    const name = err && err.name ? err.name : "UnknownError";
    const message = err && err.message ? err.message : String(err);
    console.error("JWT verify error:", name, message);
    return res.status(500).json({ message: "Server error while verifying token" });
  }
};
