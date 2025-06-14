import mongoose, { Document, Schema } from "mongoose";

// custom fields type interface
export type issues =
  | "Legal aid"
  | "startup"
  | "ADR"
  | "property dispute"
  | "miscellaneous";
export type current = "pending" | "in progress" | "answered" | "closed";
export type Urgent = "Low" | "Medium" | "High" | "Critical";
export interface FileMetadata {
  filename: string;
  url: string;
  mimetype: string;
  size: number;
}

export interface IQuery extends Document {
  fullName: string;
  email: string;
  phone: number;
  location: string;
  issueCategory: issues;
  subject: string;
  question: string;
  urgencyLevel: Urgent;
  status: current;
  document: FileMetadata;
  tags: string;
  createdAt: Date;
  updatedAt: Date;
}

const QuerySchema: Schema = new Schema<IQuery>(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    phone: {
      type: Number,
      required: true,
      validate: {
        validator: function (v: string) {
          return /^\d{10}$/.test(v);
        },
      },
    },
    location: {
      type: String,
      required: true,
    },
    issueCategory: {
      type: String,
      enum: [
        "Legal aid",
        "startup",
        "ADR",
        "property dispute",
        "miscellaneous",
      ],
      required: true,
      trim: true,
    },
    subject: {
      type: String,
      required: true,
    },
    question: {
      type: String,
      required: true,
    },
    urgencyLevel: {
      type: String,
      enum: ["Low", "Medium", "High", "Critical"],
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ["pending", "in progress", "answered", "closed"],
      default: "pending",
      required: true,
      trim: true,
    },

    document: {
      filename: String,
      url: String,
      mimetype: String,
      size: Number,
    },

    tags: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

export const Query = mongoose.model<IQuery>("Query", QuerySchema);
