import mongoose from 'mongoose';

const questionSchema = new mongoose.Schema({
  prompt: { type: String, required: true },
  options: [{ type: String, required: true }],
  answer: { type: Number, required: true },
  explanation: { type: String, default: '' },
}, { _id: true });

const testSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: { type: String, required: true },
  category: { type: String, enum: ['DSA', 'Aptitude', 'Core CS'], required: true },
  difficulty: { type: String, default: 'Intermediate' },
  duration: { type: Number, default: 20 },
  questions: [questionSchema],
}, { timestamps: true });

export default mongoose.model('Test', testSchema);
