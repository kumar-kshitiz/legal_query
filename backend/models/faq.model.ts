import mongoose from "mongoose";

const FAQSchema = new mongoose.Schema({
  question: { type: String, required: true },
  category: { type: String, required: true },
  status: { type: String, enum: ["published", "draft", "review"], default: "draft" },
  lastUpdated: { type: Date },
  answer: { type: String }
}, { timestamps: true });

export default mongoose.model("FAQ", FAQSchema);