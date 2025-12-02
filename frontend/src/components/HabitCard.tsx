// frontend/src/components/habits/HabitCard.tsx
import { useState } from 'react';
import { type Habit, type HabitLog } from '../types/habit';
import { habitService } from '../services/habitService';

interface HabitCardProps {
  habit: Habit;
  onUpdate: () => void;
}

export const HabitCard: React.FC<HabitCardProps> = ({ habit, onUpdate }) => {
  const [isLogging, setIsLogging] = useState(false);
  const [completionCount, setCompletionCount] = useState(0);
  const [notes, setNotes] = useState('');
  const [metrics, setMetrics] = useState<Record<string, any>>({});

  const handleLogHabit = async () => {
    try {
      await habitService.logHabit(habit._id, {
        completed: completionCount >= habit.frequency.target,
        completionCount,
        notes,
        metrics: habit.tracking.trackMetrics ? metrics : undefined,
      });
      
      setIsLogging(false);
      setCompletionCount(0);
      setNotes('');
      setMetrics({});
      onUpdate();
    } catch (error) {
      console.error('Failed to log habit:', error);
    }
  };

  const handleQuickComplete = async () => {
    try {
      await habitService.logHabit(habit._id, {
        completed: true,
        completionCount: habit.frequency.target,
        notes: 'Quick complete',
      });
      onUpdate();
    } catch (error) {
      console.error('Failed to complete habit:', error);
    }
  };

  return (
    <div className="card bg-base-100 shadow-md mb-4">
      <div className="card-body">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="card-title text-xl">{habit.title}</h3>
            <p className="text-base-content/70 text-sm mt-1">{habit.description}</p>
            <div className="flex items-center gap-4 mt-2">
              <span className="text-sm text-base-content/70">
                {habit.frequency.target} {habit.tracking.unit} per {habit.frequency.type}
              </span>
              <span className="badge badge-success gap-1">
                🔥 {habit.streak.current} day streak
              </span>
            </div>
          </div>
        </div>

        {!isLogging ? (
          <div className="card-actions">
            <button
              onClick={handleQuickComplete}
              className="btn btn-success"
            >
              Mark Complete
            </button>
            {habit.tracking.allowPartial && (
              <button
                onClick={() => setIsLogging(true)}
                className="btn btn-primary"
              >
                Log Progress
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {habit.tracking.allowPartial && (
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">
                    Progress ({habit.tracking.unit})
                  </span>
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min="0"
                    max={habit.frequency.target}
                    value={completionCount}
                    onChange={(e) => setCompletionCount(Number(e.target.value))}
                    className="input input-bordered w-20"
                  />
                  <span className="text-base-content/70">
                    / {habit.frequency.target}
                  </span>
                </div>
              </div>
            )}

            {habit.tracking.trackMetrics && habit.tracking.metricFields?.map(field => (
              <div key={field} className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">
                    {field.charAt(0).toUpperCase() + field.slice(1)}
                  </span>
                </label>
                <input
                  type="text"
                  value={metrics[field] || ''}
                  onChange={(e) => setMetrics(prev => ({
                    ...prev,
                    [field]: e.target.value
                  }))}
                  className="input input-bordered"
                  placeholder={`Enter ${field}`}
                />
              </div>
            ))}

            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Notes</span>
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="textarea textarea-bordered"
                rows={2}
                placeholder="Add notes about your progress..."
              />
            </div>

            <div className="card-actions">
              <button
                onClick={handleLogHabit}
                className="btn btn-success"
              >
                Save Log
              </button>
              <button
                onClick={() => setIsLogging(false)}
                className="btn btn-ghost"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};