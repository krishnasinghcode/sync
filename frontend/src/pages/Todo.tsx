import { useState, useEffect } from 'react';
import { type Todo } from '../types/todo';
import { todoService } from '../services/todoService';
import { TodoCard } from '../components/TodoCard';
import { CreateTodoForm } from '../components/CreateTodoForm';

// Change from named export to default export
const Todo: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async () => {
    try {
      const todosData = await todoService.getTodos();
      setTodos(todosData);
    } catch (error) {
      console.error('Failed to load todos:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredTodos = todos.filter(todo => {
    switch (filter) {
      case 'active':
        return !todo.isCompleted;
      case 'completed':
        return todo.isCompleted;
      default:
        return true;
    }
  });

  const completedCount = todos.filter(todo => todo.isCompleted).length;
  const activeCount = todos.length - completedCount;

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-64">
        <div className="text-lg">Loading todos...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">My Todos</h1>
          <p className="text-base-content/70 mt-2">
            {activeCount} active, {completedCount} completed
          </p>
        </div>
        <button
          onClick={() => setShowCreateForm(true)}
          className="btn btn-primary"
        >
          + New Todo
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="tabs tabs-boxed mb-6">
        <button
          className={`tab ${filter === 'all' ? 'tab-active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All ({todos.length})
        </button>
        <button
          className={`tab ${filter === 'active' ? 'tab-active' : ''}`}
          onClick={() => setFilter('active')}
        >
          Active ({activeCount})
        </button>
        <button
          className={`tab ${filter === 'completed' ? 'tab-active' : ''}`}
          onClick={() => setFilter('completed')}
        >
          Completed ({completedCount})
        </button>
      </div>

      {showCreateForm && (
        <div className="mb-8">
          <CreateTodoForm
            onTodoCreated={() => {
              setShowCreateForm(false);
              loadTodos();
            }}
            onCancel={() => setShowCreateForm(false)}
          />
        </div>
      )}

      <div className="space-y-4">
        {filteredTodos.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-base-content/70 text-lg mb-4">
              {filter === 'all' 
                ? "No todos yet. Create your first todo to get started!"
                : filter === 'active' 
                ? "No active todos. Great job!"
                : "No completed todos yet."}
            </div>
            {filter === 'all' && (
              <button
                onClick={() => setShowCreateForm(true)}
                className="btn btn-primary"
              >
                Create Your First Todo
              </button>
            )}
          </div>
        ) : (
          filteredTodos.map(todo => (
            <TodoCard
              key={todo._id}
              todo={todo}
              onUpdate={loadTodos}
              onDelete={loadTodos}
            />
          ))
        )}
      </div>
    </div>
  );
};

// Change to default export
export default Todo;