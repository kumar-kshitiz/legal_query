import mongoose, { Document, Schema } from "mongoose";

export type QueryStatus = "pending" | "in progress" | "answered" | "closed";
export type QueryUrgency = "Low" | "Medium" | "High" | "Critical";
export type QueryCategory =
  | "Legal aid"
  | "startup"
  | "ADR"
  | "property dispute"
  | "miscellaneous";

export interface IQuery extends Document {
  fullName: string;
  email: string;
  phone: number;
  location: string;
  issueCategory: QueryCategory;
  subject: string;
  question: string;
  urgencyLevel: QueryUrgency;
  status: QueryStatus;
  tags: string;
  answer?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const QuerySchema = new Schema<IQuery>(
  {
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: Number, required: true },
    location: { type: String, required: true },
    issueCategory: { type: String, enum: ["Legal aid", "startup", "ADR", "property dispute", "miscellaneous"], required: true },
    subject: { type: String, required: true },
    question: { type: String, required: true },
    urgencyLevel: { type: String, enum: ["Low", "Medium", "High", "Critical"], required: true },
    status: { type: String, enum: ["pending", "in progress", "answered", "closed"], default: "pending" },
    tags: { type: String, required: true },
    answer: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model<IQuery>("Query", QuerySchema);