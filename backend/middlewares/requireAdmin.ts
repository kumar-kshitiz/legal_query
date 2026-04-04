// middlewares/requireAdmin.ts
import { Response, NextFunction } from "express";
import { AuthRequest } from "../types/auth";

export const requireAdmin = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  if (req.user?.role !== "Admin") {
    console.log("hello user");
    return res.status(403).json({ message: "asAdmin access required" });
  }
  next();
};
