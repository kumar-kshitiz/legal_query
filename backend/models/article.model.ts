import mongoose from "mongoose";

const ArticleSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, required: true },
  status: { type: String, enum: ["published", "draft", "review"], default: "draft" },
  author: { type: String, required: true },
  publishDate: { type: Date },
  views: { type: Number, default: 0 },
  content: { type: String }
}, { timestamps: true });

export default mongoose.model("Article", ArticleSchema);