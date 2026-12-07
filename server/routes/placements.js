import { Router } from 'express';
import Placement from '../models/Placement.js';
import { protect } from '../middleware/auth.js';

const router = Router();
router.use(protect);
router.get('/', async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.company && req.query.company !== 'All companies') filter.company = req.query.company;
    if (req.query.year && req.query.year !== 'All years') filter.year = Number(req.query.year);
    const [placements, companies, years, summary] = await Promise.all([
      Placement.find(filter).sort({ year: -1, packageLpa: -1 }),
      Placement.distinct('company'), Placement.distinct('year'),
      Placement.aggregate([{ $match: filter }, { $group: { _id: null, count: { $sum: 1 }, avgPackage: { $avg: '$packageLpa' }, highest: { $max: '$packageLpa' } } }]),
    ]);
    res.json({ placements, companies, years: years.sort((a, b) => b - a), summary: summary[0] || { count: 0, avgPackage: 0, highest: 0 } });
  } catch (error) { next(error); }
});
export default router;
