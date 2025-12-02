// frontend/src/services/habitService.ts
import { type Habit, type HabitLog, type CreateHabitData } from '../types/habit';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3000/api';

// Helper function to get token with error handling
const getToken = (): string => {
  const token = localStorage.getItem('accessToken');
  if (!token) {
    throw new Error('No authentication token found. Please log in again.');
  }
  return token;
};

export const habitService = {
  // Get all habits for current user
  async getHabits(): Promise<Habit[]> {
    const token = getToken();
    
    const response = await fetch(`${API_BASE}/habits`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to fetch habits: ${response.status} ${errorText}`);
    }
    
    const result = await response.json();
    return result.data;
  },

  // Create new habit
  async createHabit(habitData: CreateHabitData): Promise<Habit> {
    const token = getToken();
    
    const response = await fetch(`${API_BASE}/habits`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(habitData),
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to create habit: ${response.status} ${errorText}`);
    }
    
    const result = await response.json();
    return result.data;
  },

  // Log habit progress
  async logHabit(habitId: string, logData: Partial<HabitLog>): Promise<void> {
    const token = getToken();
    
    const response = await fetch(`${API_BASE}/habits/${habitId}/logs`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(logData),
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to log habit: ${response.status} ${errorText}`);
    }
  },

  // Get habit logs
  async getHabitLogs(habitId: string, startDate?: string, endDate?: string): Promise<HabitLog[]> {
    const token = getToken();
    
    const params = new URLSearchParams();
    if (startDate) params.append('startDate', startDate);
    if (endDate) params.append('endDate', endDate);
    
    const response = await fetch(`${API_BASE}/habits/${habitId}/logs?${params}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to fetch habit logs: ${response.status} ${errorText}`);
    }
    
    const result = await response.json();
    return result.data;
  },
};