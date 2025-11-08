import jwt, { JwtPayload } from "jsonwebtoken";
import { User } from "../../models/user.model";
import type { Request, Response } from "express";

export interface GoogleTokenResponse {
  access_token?: string;
  expires_in?: number;
  scope?: string;
  token_type?: string;
  id_token?: string;
  refresh_token?: string;
}

export interface GoogleIdTokenPayload extends JwtPayload {
  sub?: string;
  email?: string;
  given_name?: string;
}

export interface TokenPayload {
  userId: string | unknown;
  email?: string;
  role?: string;
}

export interface UserData {
  fullName: string;
  email: string;
  oauthProvider: string;
  oauthId?: string;
  role: string;
}

export const googleCallback = async (req: Request, res: Response): Promise<void> => {
  const code = req.query.code;
  if (!code) {
    res.status(400).send("No authorization code provided");
    return;
  }

  try {
    // Exchange code for tokens from Google
    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code: String(code),
        client_id: process.env.GOOGLE_CLIENT_ID ?? "",
        client_secret: process.env.GOOGLE_CLIENT_SECRET ?? "",
        redirect_uri: process.env.GOOGLE_REDIRECT_URI ?? "",
        grant_type: "authorization_code",
      }),
    });

    if (!tokenRes.ok) {
      const err = await tokenRes.text();
      console.error("Google token exchange failed:", err);
      res.status(500).send("Failed to exchange Google authorization code");
      return;
    }

    const tokenJson = (await tokenRes.json()) as GoogleTokenResponse;
    const { id_token } = tokenJson;
    if (!id_token) {
      console.error("No ID token returned by Google");
      res.status(500).send("No ID token returned by Google");
      return;
    }

    // Decode Google ID token
    const payload = jwt.decode(id_token);
    if (!payload || typeof payload === "string") {
      console.error("Failed to decode Google ID token");
      res.status(500).send("Failed to decode Google ID token");
      return;
    }

    const jwtPayload = payload as GoogleIdTokenPayload;
    const { sub: oauthId, email, given_name } = jwtPayload;
    if (!email) {
      console.error("No email found in Google user data");
      res.status(500).send("No email found in Google user data");
      return;
    }

    // Find or create user in DB
    let user: any = await User.findOne({ email });
    if (!user) {
      const userData: UserData = {
        fullName: given_name || "",
        email,
        oauthProvider: "google",
        oauthId,
        role: "Client",
      };
      user = await User.create(userData as any);
    }

    if (!process.env.JWT_SECRET) {
      console.error("JWT_SECRET is not configured");
      res.redirect(`${process.env.CORS_ORIGIN}/login?error=oauth_failed`);
      return;
    }

    // Create access token
    const tokenPayload: TokenPayload = {
      userId: user._id,
      email: user.email,
      role: user.role,
    };

    const accessToken = jwt.sign(tokenPayload, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    // Set tokens in cookies and redirect
    res
      .cookie("token", accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      })
      .redirect(`${process.env.CORS_ORIGIN}/auth/google/success?token=${accessToken}`);
  } catch (err) {
    console.error("Google OAuth error:", err);
    res.redirect(`${process.env.CORS_ORIGIN}/login?error=oauth_failed`);
  }
};
