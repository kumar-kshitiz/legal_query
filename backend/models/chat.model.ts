import mongoose, { Document, Schema } from "mongoose";

export interface IChat extends Document {
  from: string;        
  to: string;          
  message?: string;    
  media?: string;      
  mediaType?: "image" | "video" | "audio" | "file";
  status: "sent" | "delivered" | "read";
  timestamp: Date;
}

const ChatSchema = new Schema<IChat>(
  {
    from: { type: String, required: true },
    to: { type: String, required: true },
    message: { type: String },
    media: { type: String },
    mediaType: {
      type: String,
      enum: ["image", "video", "audio", "file"],
    },
    status: {
      type: String,
      enum: ["sent", "delivered", "read"],
      default: "sent",
    },
    timestamp: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export const ChatModel = mongoose.model<IChat>("Chat", ChatSchema);
