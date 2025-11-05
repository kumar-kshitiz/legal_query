import { Request, Response } from "express";
interface GoogleAuthParams {
    redirectUri: string;
    clientId?: string;
    scope: string;
    responseType: string;
}

export const googleAuth = (req: Request, res: Response): void => {
    const redirectUri: GoogleAuthParams["redirectUri"] = process.env.GOOGLE_REDIRECT_URI;
    const clientId: GoogleAuthParams["clientId"] = process.env.GOOGLE_CLIENT_ID;
    const scope: GoogleAuthParams["scope"] = encodeURIComponent("openid email profile");
    const responseType: GoogleAuthParams["responseType"] = "code";

    const googleAuthUrl: string = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=${responseType}&scope=${scope}&prompt=select_account`;

    res.redirect(googleAuthUrl);
}