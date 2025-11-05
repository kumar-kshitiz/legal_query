import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../../models/user.model";

export const signin = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      res.status(400).json({ message: "Invalid Credentials!" });
      return;
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      res.status(400).json({ message: "Invalid Credentials!" });
      return;
    }

    if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET not set");

    const payload = {
      userId: user._id,
      email: user.email,
      role: user.role,
    };

    const secret: jwt.Secret = process.env.JWT_SECRET;


    const token = jwt.sign(payload, secret, {
      expiresIn:'7d',
    });

    // Set cookie securely
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 3600000, // 1 hour
    });

    res.status(200).json({
      token,
      success: true,
      user: {
        id: user._id,
        email: user.email,
      },
      message: "Signup successful",
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
