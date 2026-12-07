import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, select: false },
  branch: { type: String, default: 'Computer Science' },
  graduationYear: { type: Number, default: new Date().getFullYear() + 1 },
}, { timestamps: true });

export default mongoose.model('User', userSchema);
