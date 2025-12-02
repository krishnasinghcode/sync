export interface Habit {
  _id: string;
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
    lastCompleted?: string;
  };
  userId: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface HabitLog {
  _id: string;
  habitId: string;
  userId: string;
  date: string;
  completed: boolean;
  completionCount: number;
  notes: string;
  metrics?: Record<string, any>;
  details?: string[];
  loggedAt: string;
}

export interface CreateHabitData {
  title: string;
  description?: string;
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
}