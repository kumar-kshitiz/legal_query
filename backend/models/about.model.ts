import mongoose, { Document, Schema } from "mongoose";

export interface IAbout extends Document {
  title: string;
  subtitle?: string;
  content: string;
  imageUrl?: string;
  lastUpdated?: string;
}

const AboutSchema: Schema<IAbout> = new Schema<IAbout>({
  title: { type: String, required: true },
  subtitle: { type: String },
  content: { type: String, required: true },
  imageUrl: { type: String },
  lastUpdated: { type: String },
});

export default mongoose.model<IAbout>("About", AboutSchema);