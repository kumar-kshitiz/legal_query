import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../../models/user.model";

export const signup = async (req: Request, res: Response): Promise<void> => {
  try {
    const { fullName, email, phone, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      res.status(400).json({ message: "Email already exists!" });
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
      fullName,
      email,
      phone,
      password: hashedPassword,
    });

    await newUser.save();

    // Ensure JWT secret exists
    if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET not set");

    const payload = {
      userId: newUser._id,
      email: newUser.email,
      role: newUser.role,
    };

    const secret: jwt.Secret = process.env.JWT_SECRET;

    // Use string for expiry (default 1h)
    const expiresInSeconds = process.env.TOKEN_EXPIRY
      ? parseInt(process.env.TOKEN_EXPIRY)
      : 3600;

    const token = jwt.sign(payload, secret, {
      expiresIn: expiresInSeconds as unknown as number,
    });

    // Set cookie securely
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "lax" : "none",
      maxAge: 3600000, // 1 hour
    });

    res.status(200).json({
      token, // optional: remove in production if using cookie
      success: true,
      user: {
        id: newUser._id,
        email: newUser.email,
      },
      message: "Signup successful",
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
