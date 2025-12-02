import { type Todo, type CreateTodoData, type UpdateTodoData } from '../types/todo';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3000/api';

// Helper function to get token
const getToken = (): string => {
  const token = localStorage.getItem('accessToken');
  if (!token) {
    throw new Error('No authentication token found. Please log in again.');
  }
  return token;
};

export const todoService = {
  // Get all todos
  async getTodos(): Promise<Todo[]> {
    const token = getToken();
    
    const response = await fetch(`${API_BASE}/todos`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to fetch todos: ${response.status} ${errorText}`);
    }
    
    return await response.json();
  },

  // Get single todo
  async getTodo(id: string): Promise<Todo> {
    const token = getToken();
    
    const response = await fetch(`${API_BASE}/todos/${id}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to fetch todo: ${response.status} ${errorText}`);
    }
    
    return await response.json();
  },

  // Create new todo
  async createTodo(todoData: CreateTodoData): Promise<Todo> {
    const token = getToken();
    
    const response = await fetch(`${API_BASE}/todos`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(todoData),
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to create todo: ${response.status} ${errorText}`);
    }
    
    const result = await response.json();
    return result.todo;
  },

  // Update todo
  async updateTodo(id: string, todoData: UpdateTodoData): Promise<Todo> {
    const token = getToken();
    
    const response = await fetch(`${API_BASE}/todos/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(todoData),
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to update todo: ${response.status} ${errorText}`);
    }
    
    const result = await response.json();
    return result.todo;
  },

  // Delete todo
  async deleteTodo(id: string): Promise<void> {
    const token = getToken();
    
    const response = await fetch(`${API_BASE}/todos/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to delete todo: ${response.status} ${errorText}`);
    }
  },

  // Toggle todo completion (using the dedicated toggle endpoint)
  async toggleTodo(id: string): Promise<Todo> {
    const token = getToken();
    
    const response = await fetch(`${API_BASE}/todos/${id}/toggle`, {
      method: 'PATCH',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to toggle todo: ${response.status} ${errorText}`);
    }
    
    const result = await response.json();
    return result.todo;
  },

  // Get todos by status
  async getTodosByStatus(status: 'active' | 'completed'): Promise<Todo[]> {
    const token = getToken();
    
    const response = await fetch(`${API_BASE}/todos/status/${status}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to fetch todos by status: ${response.status} ${errorText}`);
    }
    
    return await response.json();
  },

  // Bulk update todos (optional - useful for batch operations)
  async updateMultipleTodos(updates: Array<{ id: string; data: UpdateTodoData }>): Promise<Todo[]> {
    const token = getToken();
    
    const response = await fetch(`${API_BASE}/todos/bulk-update`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ updates }),
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to update todos: ${response.status} ${errorText}`);
    }
    
    const result = await response.json();
    return result.todos;
  },

  // Search todos by text (optional - if you implement search backend)
  async searchTodos(query: string): Promise<Todo[]> {
    const token = getToken();
    
    const response = await fetch(`${API_BASE}/todos/search?q=${encodeURIComponent(query)}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to search todos: ${response.status} ${errorText}`);
    }
    
    return await response.json();
  },

  // Get todos with due date (optional - for due date filtering)
  async getTodosWithDueDate(): Promise<Todo[]> {
    const token = getToken();
    
    const response = await fetch(`${API_BASE}/todos/with-due-date`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to fetch todos with due dates: ${response.status} ${errorText}`);
    }
    
    return await response.json();
  },

  // Clear all completed todos (optional - bulk delete)
  async clearCompletedTodos(): Promise<void> {
    const token = getToken();
    
    const response = await fetch(`${API_BASE}/todos/clear-completed`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to clear completed todos: ${response.status} ${errorText}`);
    }
  }
};