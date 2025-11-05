import jwt, { JwtPayload } from "jsonwebtoken";
import { User } from "../../models/user.model"; 

export const googleCallback = async (req, res) => {
  const code = req.query.code;
  if (!code) return res.status(400).send("No authorization code provided");

  try {
    // Exchange code for tokens from Google
    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: process.env.GOOGLE_CLIENT_ID!,
        client_secret: process.env.GOOGLE_CLIENT_SECRET!,
        redirect_uri: process.env.GOOGLE_REDIRECT_URI!,
        grant_type: "authorization_code",
      }),
    });

    if (!tokenRes.ok) {
      const err = await tokenRes.text();
      console.error("Google token exchange failed:", err);
      return res.status(500).send("Failed to exchange Google authorization code");
    }

    const { id_token } = await tokenRes.json();
    if (!id_token) throw new Error("No ID token returned by Google");

    // Decode Google ID token
    const payload = jwt.decode(id_token);
    if (!payload || typeof payload === "string") throw new Error("Failed to decode Google ID token");

    const jwtPayload = payload as JwtPayload & { given_name?: string };
    const { sub: oauthId, email, given_name } = jwtPayload;

    if (!email) throw new Error("No email found in Google user data");

    // Find or create user in DB
    let user = await User.findOne({ email });
    if (!user) {
      const userData = {
        fullName: given_name || "",
        email,
        oauthProvider: "google",
        oauthId,
        role: "Client",
      };

      user = await User.create(userData);
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is not configured");
    }

    // Create access token
    const tokenPayload = {
      userId: user._id,
      email: user.email,
      role: user.role,
    };


    const accessToken = jwt.sign(tokenPayload, process.env.JWT_SECRET, {
     expiresIn:'7d'
    });

    // Set tokens in cookies
    res
      .cookie("token", accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite:"lax",
        maxAge: 7 * 24 * 60 * 60 * 1000, // 1 hour
      })
      .redirect(
        `${process.env.CORS_ORIGIN}/auth/google/success?token=${accessToken}`
      );
  } catch (err) {
    console.error("Google OAuth error:", err);
    res.redirect(`${process.env.CORS_ORIGIN}/login?error=oauth_failed`);
  }
};
