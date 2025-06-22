import mongoose from "mongoose";

const PageSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  content: { type: String },
  lastUpdated: { type: Date }
}, { timestamps: true });

export default mongoose.model("Page", PageSchema);