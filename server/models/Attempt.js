import mongoose from 'mongoose';

const attemptSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  test: { type: mongoose.Schema.Types.ObjectId, ref: 'Test', required: true },
  score: { type: Number, required: true },
  total: { type: Number, required: true },
  answers: [{ type: Number, default: -1 }],
  durationSeconds: { type: Number, default: 0 },
}, { timestamps: true });

export default mongoose.model('Attempt', attemptSchema);
