import express from "express";

import {
  createCommentController,
  getAllCommentsController,
  getCommentByIdController,
  getCommentByTaskIdController,
  updateCommentByIdController,
  deleteCommentController,
} from "../controller/commentController.js";

import { validate } from "../middleware/validate.js";
import {
  createCommentSchema,
  commentIdParamSchema,
  updateCommentByIdSchema,
  taskIdQuerySchema,
} from "../validations/commentValidation.js";

import authMiddleware from "../middleware/authMiddleware.js";

const commentRouter = express.Router();

commentRouter.use(authMiddleware);

commentRouter.post("/", validate(createCommentSchema), createCommentController);

commentRouter.get("/", getAllCommentsController);

commentRouter.get(
  "/task",
  validate(taskIdQuerySchema),
  getCommentByTaskIdController,
);

commentRouter.get(
  "/:id",
  validate(commentIdParamSchema),
  getCommentByIdController,
);

commentRouter.patch(
  "/:id",
  validate(updateCommentByIdSchema),
  updateCommentByIdController,
);

commentRouter.delete(
  "/:id",
  validate(commentIdParamSchema),
  deleteCommentController,
);

export default commentRouter;
