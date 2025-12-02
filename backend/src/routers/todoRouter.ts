import express from "express";
import {
    getTodos,
    getOneTodo,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleTodo,
    getTodosByStatus
} from "../controllers/todoController";
import { protect } from "../middleware/auth";

const router = express.Router();

// All routes require authentication
router.use(protect);

router.get("/", getTodos);
router.get("/status/:status", getTodosByStatus); // /api/todos/status/completed or /api/todos/status/active
router.get("/:id", getOneTodo);
router.post("/", addTodo);
router.put("/:id", updateTodo);
router.patch("/:id/toggle", toggleTodo); // Specific route for toggling completion
router.delete("/:id", deleteTodo);

export default router;