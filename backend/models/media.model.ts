import mongoose from "mongoose";

const MediaSchema = new mongoose.Schema({
  filename: { type: String, required: true },
  url: { type: String, required: true },
  type: { type: String, enum: ["image", "video", "document"], required: true },
  size: { type: Number }
}, { timestamps: true });

export default mongoose.model("Media", MediaSchema);