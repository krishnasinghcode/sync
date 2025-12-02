// backend/src/models/Habit.ts
import mongoose, { Schema, Document } from 'mongoose';

export interface IHabit extends Document {
  title: string;
  description: string;
  category: string;
  frequency: {
    type: 'daily' | 'weekly' | 'monthly';
    target: number;
    daysOfWeek?: string[];
  };
  tracking: {
    unit: string;
    allowPartial: boolean;
    trackMetrics: boolean;
    metricFields?: string[];
  };
  streak: {
    current: number;
    longest: number;
    lastCompleted?: Date;
  };
  userId: Schema.Types.ObjectId;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const HabitSchema = new Schema({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  category: { type: String, default: 'general' },
  frequency: {
    type: { 
      type: String, 
      enum: ['daily', 'weekly', 'monthly'],
      default: 'daily'
    },
    target: { type: Number, default: 1 },
    daysOfWeek: [{ type: String }]
  },
  tracking: {
    unit: { type: String, default: 'times' },
    allowPartial: { type: Boolean, default: false },
    trackMetrics: { type: Boolean, default: false },
    metricFields: [{ type: String }]
  },
  streak: {
    current: { type: Number, default: 0 },
    longest: { type: Number, default: 0 },
    lastCompleted: { type: Date }
  },
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  isActive: { type: Boolean, default: true }
}, {
  timestamps: true
});

export default mongoose.model<IHabit>('Habit', HabitSchema);