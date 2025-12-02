import Todo from "../models/todo";
import { Request, Response } from "express";
import { AuthRequest } from "../middleware/auth";

// Get all todos for current user
export const getTodos = async (req: Request, res: Response) => {
    try {
        const userId = (req as AuthRequest).user._id;
        const todos = await Todo.find({ userId }).sort({ createdAt: -1 });
        
        res.status(200).json(todos);
    } catch (err) {
        console.error("Failed to fetch todos:", err);
        res.status(500).json({ message: "Failed to fetch todos" });
    }
};

// Get single todo
export const getOneTodo = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const userId = (req as AuthRequest).user._id;

        const todo = await Todo.findOne({ _id: id, userId });

        if (!todo) {
            return res.status(404).json({ message: "Todo not found" });
        }

        res.status(200).json(todo);
    } catch (err) {
        console.error("Failed to fetch todo:", err);
        res.status(500).json({ message: "Failed to fetch todo" });
    }
};

// Add new todo
export const addTodo = async (req: Request, res: Response) => {
    try {
        const { text, description, isCompleted, dueDate } = req.body;
        const userId = (req as AuthRequest).user._id;
        
        if (!text || text.trim() === '') {
            return res.status(400).json({ message: "Todo text is required" });
        }

        const newTodo = new Todo({
            text: text.trim(),
            description: description?.trim(),
            isCompleted: isCompleted || false,
            dueDate: dueDate || undefined,
            userId
        });

        await newTodo.save();
        res.status(201).json({ 
            message: "Todo successfully created", 
            todo: newTodo 
        });
    } catch (err) {
        console.error("Failed to create todo:", err);
        res.status(500).json({ message: "Failed to create todo" });
    }
};

// Update todo
export const updateTodo = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const userId = (req as AuthRequest).user._id;
        const { text, description, isCompleted, dueDate } = req.body;

        // Find the todo and verify ownership
        const todo = await Todo.findOne({ _id: id, userId });
        if (!todo) {
            return res.status(404).json({ message: "Todo not found" });
        }

        // Update fields
        if (text !== undefined) {
            if (!text || text.trim() === '') {
                return res.status(400).json({ message: "Todo text cannot be empty" });
            }
            todo.text = text.trim();
        }
        
        if (description !== undefined) {
            todo.description = description?.trim();
        }
        
        if (isCompleted !== undefined) {
            todo.isCompleted = isCompleted;
        }
        
        if (dueDate !== undefined) {
            todo.dueDate = dueDate || undefined;
        }

        const updatedTodo = await todo.save();

        res.status(200).json({ 
            message: "Todo updated successfully", 
            todo: updatedTodo 
        });
    } catch (err) {
        console.error("Error updating todo:", err);
        res.status(500).json({ message: "Error updating todo" });
    }
};

// Delete todo
export const deleteTodo = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const userId = (req as AuthRequest).user._id;

        const deletedTodo = await Todo.findOneAndDelete({ _id: id, userId });

        if (!deletedTodo) {
            return res.status(404).json({ message: "Todo not found" });
        }

        res.status(200).json({ 
            message: "Todo deleted successfully",
            todo: deletedTodo 
        });
    } catch (err) {
        console.error("Error deleting todo:", err);
        res.status(500).json({ message: "Error deleting todo" });
    }
};

// Toggle todo completion status
export const toggleTodo = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const userId = (req as AuthRequest).user._id;

        const todo = await Todo.findOne({ _id: id, userId });
        if (!todo) {
            return res.status(404).json({ message: "Todo not found" });
        }

        todo.isCompleted = !todo.isCompleted;
        const updatedTodo = await todo.save();

        res.status(200).json({ 
            message: "Todo status updated successfully", 
            todo: updatedTodo 
        });
    } catch (err) {
        console.error("Error toggling todo:", err);
        res.status(500).json({ message: "Error updating todo status" });
    }
};

// Get todos by completion status
export const getTodosByStatus = async (req: Request, res: Response) => {
    try {
        const { status } = req.params;
        const userId = (req as AuthRequest).user._id;

        let isCompleted: boolean;
        if (status === 'completed') {
            isCompleted = true;
        } else if (status === 'active') {
            isCompleted = false;
        } else {
            return res.status(400).json({ message: "Invalid status parameter" });
        }

        const todos = await Todo.find({ userId, isCompleted }).sort({ createdAt: -1 });
        
        res.status(200).json(todos);
    } catch (err) {
        console.error("Failed to fetch todos by status:", err);
        res.status(500).json({ message: "Failed to fetch todos" });
    }
};