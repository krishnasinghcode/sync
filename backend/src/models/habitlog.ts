// backend/src/models/HabitLog.ts
import mongoose, { Schema, Document } from 'mongoose';

export interface IHabitLog extends Document {
  habitId: Schema.Types.ObjectId;
  userId: Schema.Types.ObjectId;
  date: string; // YYYY-MM-DD format
  completed: boolean;
  completionCount: number;
  notes: string;
  metrics?: Record<string, any>;
  details?: string[];
  loggedAt: Date;
}

const HabitLogSchema = new Schema({
  habitId: { type: Schema.Types.ObjectId, ref: 'Habit', required: true },
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: String, required: true }, // Store as string for easy querying
  completed: { type: Boolean, default: false },
  completionCount: { type: Number, default: 0 },
  notes: { type: String, default: '' },
  metrics: { type: Schema.Types.Mixed },
  details: [{ type: String }],
  loggedAt: { type: Date, default: Date.now }
}, {
  timestamps: true
});

// Compound index for efficient queries
HabitLogSchema.index({ habitId: 1, date: 1 }, { unique: true });

export default mongoose.model<IHabitLog>('HabitLog', HabitLogSchema);