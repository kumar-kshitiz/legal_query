import mongoose, { Document, Schema } from "mongoose";

export interface IAssistance extends Document {
  heading: string;
  subheading: string;
  description: string;
  category: string;
  buttonText: string; 
  path: string;       
  createdAt?: Date;
  updatedAt?: Date;
}

const AssistanceSchema: Schema<IAssistance> = new Schema<IAssistance>({
  heading: { type: String, required: true },
  subheading: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, required: true },
  buttonText: { type: String, required: true }, 
  path: { type: String, required: true },       
  },
  { timestamps: true } 
);

export default mongoose.model<IAssistance>("Assistance", AssistanceSchema);