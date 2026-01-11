// controllers/login/googlecallback.controller.ts
import type { Request, Response } from "express";
import { OAuth2Client } from "google-auth-library";
import googleConfig from "../../Config/google";
import { signJwt, cookieOptions, COOKIE_NAME } from "../../Config/auth.service";
import { User } from "../../models/user.model";

const client = new OAuth2Client(googleConfig.clientId, googleConfig.clientSecret, googleConfig.redirectUri);

export const googleCallback = async (req: Request, res: Response): Promise<void> => {
  try {
    const code = req.query.code as string | undefined;
    const state = req.query.state as string | undefined;
    const cookieState = req.cookies?.oauth_state as string | undefined;

    if (!code) {
      res.status(400).send("No authorization code provided");
      return;
    }

    // Verify state to mitigate CSRF
    if (!state || !cookieState || state !== cookieState) {
      res.clearCookie("oauth_state");
      res.status(400).send("Invalid or missing OAuth state.");
      return;
    }

    // Exchange code for tokens using Google lib
    const { tokens } = await client.getToken({
      code,
      // clientId, clientSecret and redirect are already set in client constructor
    });

    if (!tokens.id_token) {
      console.error("No id_token returned by Google");
      res.status(500).send("No ID token returned by Google");
      return;
    }

    // Verify id_token
    const ticket = await client.verifyIdToken({
      idToken: tokens.id_token,
      audience: googleConfig.clientId,
    });

    const payload = ticket.getPayload();
    if (!payload) {
      res.status(400).send("Unable to verify Google user.");
      return;
    }

    const { sub: oauthId, email, email_verified, given_name, family_name, picture } = payload as any;

    if (!email) {
      res.status(400).send("Google account does not have an email.");
      return;
    }

    // Find or create user — keep schema-compatible
    let user = await User.findOne({ email }).exec();
    if (!user) {
      // Create minimal user record for OAuth user (no local password)
      user = new User({
        fullName: `${given_name || ""} ${family_name || ""}`.trim() || given_name || family_name || email,
        email,
        password: undefined, // no local password
        role: "Client",
        status: "active",
        googleId: oauthId,
        provider: "google",
        picture,
      } as any);
      await user.save();
    } else {
      // update googleId/picture if missing
      let changed = false;
      if (!user.googleId && oauthId) {
        (user as any).googleId = oauthId;
        changed = true;
      }
      if (!user.provider) {
        (user as any).provider = "google";
        changed = true;
      }
      if (!user.picture && picture) {
        (user as any).picture = picture;
        changed = true;
      }
      if (changed) await user.save();
    }

    // Create app JWT
    const tokenPayload = {
      userId: user._id,
      email: user.email,
      role: user.role,
    };

    const accessToken = signJwt(tokenPayload);

    // clear oauth_state
    res.clearCookie("oauth_state");

    // set HttpOnly cookie (name matches your middleware expectation: accessToken)
    res.cookie(COOKIE_NAME, accessToken, cookieOptions());

    // Redirect to frontend callback (no token in query)
    const redirectTo = `${googleConfig.frontendUrl.replace(/\/$/, "")}/auth/google/success`;
    return res.redirect(redirectTo);
  } catch (err) {
    console.error("Google OAuth error:", err);
    const redirectTo = `${googleConfig.frontendUrl.replace(/\/$/, "")}/login?error=oauth_failed`;
    return res.redirect(redirectTo);
  }
};