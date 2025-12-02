export interface Todo {
  _id: string;
  text: string;
  description?: string;
  isCompleted: boolean;
  dueDate?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTodoData {
  text: string;
  description?: string;
  dueDate?: string;
}

export interface UpdateTodoData {
  text?: string;
  description?: string;
  isCompleted?: boolean;
  dueDate?: string;
}