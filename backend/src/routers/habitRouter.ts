// backend/src/routes/habits.ts
import express from 'express';
import {
  createHabit,
  getUserHabits,
  logHabit,
  getHabitLogs
} from '../controllers/habitController';
import { protect } from '../middleware/auth';

const router = express.Router();

router.use(protect);

router.route('/')
  .post(createHabit)
  .get(getUserHabits);

router.route('/:habitId/logs')
  .post(logHabit)
  .get(getHabitLogs);

export default router;