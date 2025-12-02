// frontend/src/pages/HabitsPage.tsx
import { useState, useEffect } from 'react';
import { type Habit } from '../types/habit';
import { habitService } from '../services/habitService';
import { HabitCard } from '../components/HabitCard';
import { CreateHabitForm } from '../components/CreateHabitForm';

export const Habits: React.FC = () => {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);

  useEffect(() => {
    loadHabits();
  }, []);

  const loadHabits = async () => {
    try {
      const habitsData = await habitService.getHabits();
      setHabits(habitsData);
    } catch (error) {
      console.error('Failed to load habits:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-64">
        <div className="text-lg">Loading habits...</div>
      </div>
    );
  }

  return (
    <div className="habits-page container mx-auto px-4 py-8 max-w-4xl">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">My Habits</h1>
        <button
          onClick={() => setShowCreateForm(true)}
          className="btn btn-primary"
        >
          + New Habit
        </button>
      </div>

      {showCreateForm && (
        <div className="mb-8">
          <CreateHabitForm
            onHabitCreated={() => {
              setShowCreateForm(false);
              loadHabits();
            }}
            onCancel={() => setShowCreateForm(false)}
          />
        </div>
      )}

      <div className="habits-list">
        {habits.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-lg mb-4">
              No habits yet. Create your first habit to start tracking!
            </div>
            <button
              onClick={() => setShowCreateForm(true)}
              className="btn btn-primary"
            >
              Create Your First Habit
            </button>
          </div>
        ) : (
          habits.map(habit => (
            <HabitCard
              key={habit._id}
              habit={habit}
              onUpdate={loadHabits}
            />
          ))
        )}
      </div>
    </div>
  );
};