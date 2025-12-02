import { useState } from 'react';
import { type CreateTodoData } from '../types/todo';
import { todoService } from '../services/todoService';

interface CreateTodoFormProps {
  onTodoCreated: () => void;
  onCancel: () => void;
}

export const CreateTodoForm: React.FC<CreateTodoFormProps> = ({
  onTodoCreated,
  onCancel,
}) => {
  const [formData, setFormData] = useState<CreateTodoData>({
    text: '',
    description: '',
    dueDate: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.text.trim()) return;

    setIsSubmitting(true);
    try {
      await todoService.createTodo(formData);
      setFormData({ text: '', description: '', dueDate: '' });
      onTodoCreated();
    } catch (error) {
      console.error('Failed to create todo:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field: keyof CreateTodoData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="card bg-base-100 shadow-lg">
      <div className="card-body">
        <h2 className="card-title">Add New Todo</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold">Todo Title *</span>
            </label>
            <input
              type="text"
              value={formData.text}
              onChange={(e) => handleChange('text', e.target.value)}
              className="input input-bordered"
              placeholder="What needs to be done?"
              required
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
              placeholder="Add more details..."
              rows={3}
            />
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold">Due Date</span>
            </label>
            <input
              type="date"
              value={formData.dueDate}
              onChange={(e) => handleChange('dueDate', e.target.value)}
              className="input input-bordered"
            />
          </div>

          <div className="card-actions justify-end">
            <button
              type="submit"
              disabled={isSubmitting || !formData.text.trim()}
              className="btn btn-primary"
            >
              {isSubmitting ? 'Creating...' : 'Create Todo'}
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