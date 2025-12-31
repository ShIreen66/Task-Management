import express from "express";
import auth from "../middleware/auth.middleware.js";
import {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
} from "../controllers/task.controller.js";

const router = express.Router();

router.post("/", auth, createTask);
router.get("/", auth, getTasks);
router.get("/:id", auth, getTaskById);
router.patch("/:id", auth, updateTask);
router.delete("/:id", auth, deleteTask);

export default router;
