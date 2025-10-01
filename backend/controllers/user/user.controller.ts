import { Request, Response } from "express";
import { User } from "../../models/user.model";
import bcrypt from "bcrypt";

const SALT_ROUNDS = 10;

// Get all users
export const getUsers = async (req: Request, res: Response) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : "Server error" });
  }
};

// Get user by ID
export const getUserById = async (req: Request, res: Response) => {
  try {
    const user = await User.findById(req.params.id).select("-password");
    if (!user)  res.status(404).json({ error: "User not found" });

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : "Server error" });
  }
};

// Create a new user
export const createUser = async (req: Request, res: Response) => {
  try {
    const { fullName, email, phone, password, role, status } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser)  res.status(400).json({ error: "Email already exists" });

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
    const user = new User({
      fullName,
      email,
      phone,
      password: hashedPassword,
      role,
      status,
      lastActive: new Date(),
    });

    await user.save();

    const { password: _, ...userWithoutPassword } = user.toObject();
    res.status(201).json(userWithoutPassword);
  } catch (err) {
    res.status(400).json({ error: err instanceof Error ? err.message : "Failed to create user" });
  }
};

// Update a user
export const updateUser = async (req: Request, res: Response) => {
  try {
    const { currentPassword, newPassword, ...updateData } = req.body;

    const user = await User.findById(req.params.id);
    if (!user)  res.status(404).json({ error: "User not found" });

    // Handle password update
    if (newPassword) {
      if (!currentPassword)  res.status(400).json({ error: "Current password is required" });

      const isMatch = await bcrypt.compare(currentPassword, user.password);
      if (!isMatch)  res.status(400).json({ error: "Current password is incorrect" });

      updateData.password = await bcrypt.hash(newPassword, SALT_ROUNDS);
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      { ...updateData, lastActive: new Date() },
      { new: true }
    ).select("-password");

    res.json(updatedUser);
  } catch (err) {
    res.status(400).json({ error: err instanceof Error ? err.message : "Failed to update user" });
  }
};

// Delete a user
export const deleteUser = async (req: Request, res: Response) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    if (!deletedUser)  res.status(404).json({ error: "User not found" });

    res.json({ message: "User deleted" });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : "Failed to delete user" });
  }
};
