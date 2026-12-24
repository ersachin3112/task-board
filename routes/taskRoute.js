import express from "express";
import {
  createTaskController,
  bulkCreateTasksController,
  getAllTasksController,
  getTaskByIdController,
  updateTaskByIdController,
  deleteTaskController,
  addLabelToTaskController,
} from "../controller/taskController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const taskRouter = express.Router();

taskRouter.use(authMiddleware);

taskRouter.post("/", createTaskController);

taskRouter.get("/", getAllTasksController);

taskRouter.post("/bulk", bulkCreateTasksController);

taskRouter.get("/:id", getTaskByIdController);

taskRouter.patch("/:id", updateTaskByIdController);

taskRouter.delete("/:id", deleteTaskController);

taskRouter.post("/:id/labels", addLabelToTaskController);

export default taskRouter;
