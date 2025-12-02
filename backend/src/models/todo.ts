import mongoose, { Schema, Document } from 'mongoose';

export interface ITodo extends Document {
  text: string;
  description?: string;
  isCompleted: boolean;
  dueDate?: Date;
  userId: mongoose.Types.ObjectId; // Add this line
  createdAt: Date;
  updatedAt: Date;
}

const todoSchema = new Schema({
  text: { type: String, required: true },
  description: { type: String },
  isCompleted: { type: Boolean, required: true, default: false },
  dueDate: { type: Date },
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true } // Add this line
}, {
  timestamps: true
});

const Todo = mongoose.model<ITodo>("Todo", todoSchema);
export default Todo;