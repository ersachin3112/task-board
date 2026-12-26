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
import { validate } from "../middleware/validate.js";
import {
  createTaskSchema,
  bulkCreateTasksSchema,
  getAllTasksSchema,
  taskIdParamSchema,
  updateTaskSchema,
  addLabelToTaskSchema,
} from "../validations/taskValidation.js";

const taskRouter = express.Router();

taskRouter.use(authMiddleware);

taskRouter.post("/", validate(createTaskSchema), createTaskController);

taskRouter.get("/", validate(getAllTasksSchema), getAllTasksController);

taskRouter.post(
  "/bulk",
  validate(bulkCreateTasksSchema),
  bulkCreateTasksController,
);

taskRouter.get("/:id", validate(taskIdParamSchema), getTaskByIdController);

taskRouter.patch("/:id", validate(updateTaskSchema), updateTaskByIdController);

taskRouter.delete("/:id", validate(taskIdParamSchema), deleteTaskController);

taskRouter.post(
  "/:id/labels",
  validate(addLabelToTaskSchema),
  addLabelToTaskController,
);

export default taskRouter;
