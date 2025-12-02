import { Request, Response } from 'express';
import Habit from '../models/Habit';
import HabitLog from '../models/HabitLog';
import { AuthRequest } from '../middleware/auth';

export const createHabit = async (req: Request, res: Response) => {
  try {
    const userId = (req as AuthRequest).user._id;
    
    const habitData = {
      ...req.body,
      userId
    };

    const habit = new Habit(habitData);
    await habit.save();
    
    res.status(201).json({
      success: true,
      data: habit
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

export const getUserHabits = async (req: Request, res: Response) => {
  try {
    const userId = (req as AuthRequest).user._id;
    const habits = await Habit.find({ userId, isActive: true });
    
    res.json({
      success: true,
      data: habits
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

export const logHabit = async (req: Request, res: Response) => {
  try {
    const { habitId } = req.params;
    const userId = (req as AuthRequest).user._id;
    
    // Validate habitId
    if (!habitId) {
      return res.status(400).json({
        success: false,
        error: 'Habit ID is required'
      });
    }

    const habit = await Habit.findById(habitId);
    if (!habit) {
      return res.status(404).json({
        success: false,
        error: 'Habit not found'
      });
    }

    // Check if user owns this habit
    if (habit.userId.toString() !== userId.toString()) {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to log this habit'
      });
    }

    // Check if log already exists for today
    const today = new Date();
    const todayString = today.toISOString().split('T')[0];
    
    const existingLog = await HabitLog.findOne({
      habitId,
      userId,
      date: todayString
    });

    if (existingLog) {
      // Update existing log
      Object.assign(existingLog, req.body);
      await existingLog.save();
    } else {
      // Create new log
      const logData = {
        ...req.body,
        habitId,
        userId,
        date: todayString
      };
      const habitLog = new HabitLog(logData);
      await habitLog.save();
    }

    // Update streak
    await updateStreak(habitId);

    res.json({
      success: true,
      message: 'Habit logged successfully'
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

export const getHabitLogs = async (req: Request, res: Response) => {
  try {
    const { habitId } = req.params;
    const userId = (req as AuthRequest).user._id;
    const { startDate, endDate } = req.query;
    
    // Validate habitId
    if (!habitId) {
      return res.status(400).json({
        success: false,
        error: 'Habit ID is required'
      });
    }

    // Check if user owns this habit
    const habit = await Habit.findById(habitId);
    if (!habit || habit.userId.toString() !== userId.toString()) {
      return res.status(404).json({
        success: false,
        error: 'Habit not found'
      });
    }

    const filter: any = { habitId, userId };
    
    if (startDate && endDate) {
      filter.date = {
        $gte: startDate,
        $lte: endDate
      };
    }

    const logs = await HabitLog.find(filter).sort({ date: -1 });

    res.json({
      success: true,
      data: logs
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// Utility function to update streak
const updateStreak = async (habitId: string) => {
  try {
    const habit = await Habit.findById(habitId);
    if (!habit) return;

    const logs = await HabitLog.find({ 
      habitId, 
      completed: true 
    }).sort({ date: -1 });

    if (logs.length === 0) {
      habit.streak.current = 0;
      await habit.save();
      return;
    }

    let currentStreak = 0;
    
    // Safely access the first log with proper null checking
    const firstLog = logs[0];
    if (!firstLog?.date) {
      habit.streak.current = 0;
      await habit.save();
      return;
    }

    let currentDate = new Date(firstLog.date);
    let streakBroken = false;

    for (let i = 0; i < logs.length; i++) {
      const currentLog = logs[i];
      if (!currentLog?.date) continue;

      const logDate = new Date(currentLog.date);
      
      if (i === 0) {
        // First log - check if it's today or yesterday
        const today = new Date();
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);
        
        if (isSameDay(logDate, today) || isSameDay(logDate, yesterday)) {
          currentStreak = 1;
        } else {
          break;
        }
      } else {
        const prevLog = logs[i-1];
        if (!prevLog?.date) break;

        const prevLogDate = new Date(prevLog.date);
        if (isConsecutiveDays(logDate, prevLogDate)) {
          currentStreak++;
        } else {
          break;
        }
      }
    }

    habit.streak.current = currentStreak;
    habit.streak.longest = Math.max(currentStreak, habit.streak.longest || 0);
    
    // Use lastCompleted instead of lastUpdated if that's what your model has
    if ('lastCompleted' in habit.streak) {
      (habit.streak as any).lastCompleted = new Date();
    }
    
    await habit.save();
  } catch (error) {
    console.error('Error updating streak:', error);
  }
};

const isConsecutiveDays = (date1: Date, date2: Date): boolean => {
  const diffTime = Math.abs(date2.getTime() - date1.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays === 1;
};

const isSameDay = (date1: Date, date2: Date): boolean => {
  return date1.toDateString() === date2.toDateString();
};