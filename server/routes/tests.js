import { Router } from 'express';
import Test from '../models/Test.js';
import Attempt from '../models/Attempt.js';
import { protect } from '../middleware/auth.js';

const router = Router();
router.use(protect);
router.get('/', async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.category && req.query.category !== 'All') filter.category = req.query.category;
    if (req.query.search) filter.$or = [{ company: new RegExp(req.query.search, 'i') }, { title: new RegExp(req.query.search, 'i') }];
    res.json(await Test.find(filter).select('-questions.answer -questions.explanation').sort({ company: 1 }));
  } catch (error) { next(error); }
});
router.get('/:id', async (req, res, next) => {
  try {
    const test = await Test.findById(req.params.id);
    if (!test) return res.status(404).json({ message: 'Test not found.' });
    res.json({ ...test.toObject(), questions: test.questions.map(({ _id, prompt, options }) => ({ _id, prompt, options })) });
  } catch (error) { next(error); }
});
router.post('/:id/submit', async (req, res, next) => {
  try {
    const test = await Test.findById(req.params.id);
    if (!test) return res.status(404).json({ message: 'Test not found.' });
    const answers = Array.isArray(req.body.answers) ? req.body.answers : [];
    if (answers.length !== test.questions.length) return res.status(400).json({ message: 'Please submit an answer for every question.' });
    const score = test.questions.reduce((sum, question, i) => sum + (Number(answers[i]) === question.answer ? 1 : 0), 0);
    const attempt = await Attempt.create({ user: req.user._id, test: test._id, score, total: test.questions.length, answers, durationSeconds: Math.max(0, Number(req.body.durationSeconds) || 0) });
    res.status(201).json({ attempt, score, total: test.questions.length, review: test.questions.map((question, i) => ({ prompt: question.prompt, options: question.options, answer: question.answer, selected: Number(answers[i]), explanation: question.explanation })) });
  } catch (error) { next(error); }
});
export default router;
