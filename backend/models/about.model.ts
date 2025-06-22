import mongoose from "mongoose";
const AboutSchema = new mongoose.Schema({
  title: { type: String, required: true },
  subtitle: String,
  content: { type: String, required: true },
  imageUrl: String,
  lastUpdated: String,
});
export default mongoose.model("About", AboutSchema);