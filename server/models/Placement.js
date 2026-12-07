import mongoose from 'mongoose';

const placementSchema = new mongoose.Schema({
  company: { type: String, required: true },
  year: { type: Number, required: true },
  role: { type: String, default: 'Software Engineer' },
  packageLpa: { type: Number, required: true },
  minCgpa: { type: Number, default: 7 },
  rounds: [String],
  questions: [String],
}, { timestamps: true });

export default mongoose.model('Placement', placementSchema);
