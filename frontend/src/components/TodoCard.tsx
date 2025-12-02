import { useState } from 'react';
import { type Todo } from '../types/todo';
import { todoService } from '../services/todoService';

interface TodoCardProps {
  todo: Todo;
  onUpdate: () => void;
  onDelete: () => void;
}

export const TodoCard: React.FC<TodoCardProps> = ({ todo, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [editDescription, setEditDescription] = useState(todo.description || '');
  const [isLoading, setIsLoading] = useState(false);

  const handleToggleComplete = async () => {
    setIsLoading(true);
    try {
      // Use the dedicated toggle endpoint instead of updateTodo
      await todoService.toggleTodo(todo._id);
      onUpdate();
    } catch (error) {
      console.error('Failed to toggle todo:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveEdit = async () => {
    if (!editText.trim()) return;
    
    setIsLoading(true);
    try {
      await todoService.updateTodo(todo._id, {
        text: editText,
        description: editDescription,
      });
      setIsEditing(false);
      onUpdate();
    } catch (error) {
      console.error('Failed to update todo:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancelEdit = () => {
    setEditText(todo.text);
    setEditDescription(todo.description || '');
    setIsEditing(false);
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this todo?')) return;
    
    setIsLoading(true);
    try {
      await todoService.deleteTodo(todo._id);
      onDelete();
    } catch (error) {
      console.error('Failed to delete todo:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <div className={`card bg-base-100 shadow-md border-l-4 ${todo.isCompleted ? 'border-l-success' : 'border-l-warning'}`}>
      <div className="card-body">
        {isEditing ? (
          // Edit Mode
          <div className="space-y-3">
            <input
              type="text"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              className="input input-bordered input-sm w-full"
              placeholder="Todo title..."
            />
            <textarea
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              className="textarea textarea-bordered textarea-sm w-full"
              placeholder="Description (optional)"
              rows={2}
            />
            <div className="card-actions justify-end">
              <button
                onClick={handleSaveEdit}
                disabled={isLoading || !editText.trim()}
                className="btn btn-success btn-sm"
              >
                {isLoading ? 'Saving...' : 'Save'}
              </button>
              <button
                onClick={handleCancelEdit}
                disabled={isLoading}
                className="btn btn-ghost btn-sm"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          // View Mode
          <div className="space-y-2">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={todo.isCompleted}
                  onChange={handleToggleComplete}
                  disabled={isLoading}
                  className="checkbox checkbox-success"
                />
                <div>
                  <h3 className={`font-semibold ${todo.isCompleted ? 'line-through text-base-content/60' : ''}`}>
                    {todo.text}
                  </h3>
                  {todo.description && (
                    <p className="text-sm text-base-content/70 mt-1">
                      {todo.description}
                    </p>
                  )}
                </div>
              </div>
            </div>
            
            <div className="flex justify-between items-center mt-3">
              <div className="text-xs text-base-content/50">
                {todo.dueDate && (
                  <span>Due: {formatDate(todo.dueDate)}</span>
                )}
                <span className="ml-3">
                  Created: {formatDate(todo.createdAt)}
                </span>
              </div>
              
              <div className="flex gap-1">
                <button
                  onClick={() => setIsEditing(true)}
                  disabled={isLoading}
                  className="btn btn-ghost btn-xs"
                >
                  ✏️
                </button>
                <button
                  onClick={handleDelete}
                  disabled={isLoading}
                  className="btn btn-ghost btn-xs text-error"
                >
                  🗑️
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};