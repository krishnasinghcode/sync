// frontend/src/components/habits/CreateHabitForm.tsx
import { useState } from 'react';
import { type CreateHabitData } from '../types/habit';
import { habitService } from '../services/habitService';

interface CreateHabitFormProps {
  onHabitCreated: () => void;
  onCancel: () => void;
}

export const CreateHabitForm: React.FC<CreateHabitFormProps> = ({
  onHabitCreated,
  onCancel,
}) => {
  const [formData, setFormData] = useState<CreateHabitData>({
    title: '',
    description: '',
    category: 'general',
    frequency: {
      type: 'daily',
      target: 1,
      daysOfWeek: [],
    },
    tracking: {
      unit: 'times',
      allowPartial: false,
      trackMetrics: false,
      metricFields: [],
    },
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await habitService.createHabit(formData);
      onHabitCreated();
    } catch (error) {
      console.error('Failed to create habit:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field: string, value: any) => {
    setFormData(prev => {
      const [parent, child] = field.split('.');
      if (child) {
        return {
          ...prev,
          [parent]: {
            ...prev[parent as keyof CreateHabitData],
            [child]: value,
          },
        };
      }
      return { ...prev, [field]: value };
    });
  };

  return (
    <div className="card bg-base-100 shadow-xl">
      <div className="card-body">
        <h2 className="card-title text-2xl mb-4">Create New Habit</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold">Habit Title *</span>
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => handleChange('title', e.target.value)}
              className="input input-bordered"
              placeholder="e.g., DSA Practice, Gym Workout"
            />
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold">Description</span>
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              className="textarea textarea-bordered"
              rows={2}
              placeholder="Describe your habit..."
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Frequency Type</span>
              </label>
              <select
                value={formData.frequency.type}
                onChange={(e) => handleChange('frequency.type', e.target.value)}
                className="select select-bordered"
              >
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
              </select>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Target</span>
              </label>
              <input
                type="number"
                min="1"
                value={formData.frequency.target}
                onChange={(e) => handleChange('frequency.target', Number(e.target.value))}
                className="input input-bordered"
              />
            </div>
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold">Unit</span>
            </label>
            <input
              type="text"
              value={formData.tracking.unit}
              onChange={(e) => handleChange('tracking.unit', e.target.value)}
              className="input input-bordered"
              placeholder="e.g., questions, minutes, kg"
            />
          </div>

          <div className="flex flex-wrap gap-6">
            <label className="cursor-pointer label justify-start gap-2">
              <input
                type="checkbox"
                checked={formData.tracking.allowPartial}
                onChange={(e) => handleChange('tracking.allowPartial', e.target.checked)}
                className="checkbox checkbox-primary"
              />
              <span className="label-text">Allow partial completion</span>
            </label>

            <label className="cursor-pointer label justify-start gap-2">
              <input
                type="checkbox"
                checked={formData.tracking.trackMetrics}
                onChange={(e) => handleChange('tracking.trackMetrics', e.target.checked)}
                className="checkbox checkbox-primary"
              />
              <span className="label-text">Track metrics</span>
            </label>
          </div>

          <div className="card-actions justify-end pt-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-primary"
            >
              {isSubmitting ? (
                <>
                  <span className="loading loading-spinner"></span>
                  Creating...
                </>
              ) : (
                'Create Habit'
              )}
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="btn btn-ghost"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};