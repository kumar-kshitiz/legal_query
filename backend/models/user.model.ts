import mongoose, { Document, Schema } from 'mongoose';

export type UserRole = 'Client' | 'Admin';

export interface IUser extends Document {
  fullName: string;
  email: string;
  phone: string;
//   role: UserRole;
  password: string; 
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema: Schema = new Schema<IUser>(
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
      type: String,
      required: true,
    },
    // role: {
    //   type: String,
    //   enum: ['Client', 'Admin'],
    //   default: 'Client',
    // },
    password: {
      type: String,
      required: true,  
    },
  },
  {
    timestamps: true,
  }
);

export const UserModel = mongoose.model<IUser>('User', UserSchema);