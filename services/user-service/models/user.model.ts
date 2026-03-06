import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>({
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true
  }
}, {
  timestamps: true
});

export default mongoose.model<IUser>('User', userSchema);
