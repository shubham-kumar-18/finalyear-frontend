import { Router } from 'express';
import Attempt from '../models/Attempt.js';
import { protect } from '../middleware/auth.js';

const router = Router();
router.use(protect);
router.get('/me', async (req, res, next) => {
  try { res.json(await Attempt.find({ user: req.user._id }).populate('test', 'title company category').sort({ createdAt: -1 })); }
  catch (error) { next(error); }
});
router.get('/leaderboard', async (_req, res, next) => {
  try {
    const rows = await Attempt.aggregate([
      { $group: { _id: '$user', attempts: { $sum: 1 }, points: { $sum: '$score' }, possible: { $sum: '$total' }, best: { $max: { $multiply: [{ $divide: ['$score', '$total'] }, 100] } } } },
      { $sort: { points: -1, best: -1 } }, { $limit: 50 },
      { $lookup: { from: 'users', localField: '_id', foreignField: '_id', as: 'student' } }, { $unwind: '$student' },
      { $project: { name: '$student.name', branch: '$student.branch', attempts: 1, points: 1, possible: 1, best: { $round: ['$best', 0] } } },
    ]);
    res.json(rows);
  } catch (error) { next(error); }
});
router.get('/stats', async (req, res, next) => {
  try {
    const [attempts, recent] = await Promise.all([
      Attempt.find({ user: req.user._id }).populate('test', 'title company category').sort({ createdAt: 1 }),
      Attempt.find({ user: req.user._id }).populate('test', 'title company category').sort({ createdAt: -1 }).limit(5),
    ]);
    const scores = attempts.map((a) => Math.round((a.score / a.total) * 100));
    res.json({ testsTaken: attempts.length, average: scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0, best: scores.length ? Math.max(...scores) : 0, recent, trend: attempts.slice(-8).map((a) => ({ date: a.createdAt, score: Math.round((a.score / a.total) * 100) })) });
  } catch (error) { next(error); }
});
export default router;
