// Config/auth.service.ts
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import type { CookieOptions } from "express";

dotenv.config();

if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET environment variable is not set. Server cannot start without it.");
}
const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN ?? "7d";
const COOKIE_NAME = process.env.JWT_COOKIE_NAME ?? "accessToken";

export function signJwt(payload: object) {
  // Use casts to satisfy TypeScript overloads in @types/jsonwebtoken
  // jwt.sign accepts string | object | Buffer as payload and Secret as key.
  return jwt.sign(payload as string | object | Buffer, JWT_SECRET as jwt.Secret, {
    expiresIn: JWT_EXPIRES_IN as jwt.SignOptions["expiresIn"],
  } as jwt.SignOptions);
}

export function verifyJwt(token: string) {
  try {
    return jwt.verify(token, JWT_SECRET as jwt.Secret);
  } catch (err) {
    return null;
  }
}

export function cookieOptions(): CookieOptions {
  const isProd = process.env.NODE_ENV === "production";
  return {
    httpOnly: true,
    secure: isProd, // only over HTTPS in production
    sameSite: "none",
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    path: "/",
  };
}

export { COOKIE_NAME };