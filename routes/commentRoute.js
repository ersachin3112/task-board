import express from "express";

import {
  createCommentController,
  getAllCommentsController,
  getCommentByIdController,
  getCommentByTaskIdController,
  updateCommentByIdController,
  deleteCommentController,
} from "../controller/commentController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const commentRouter = express.Router();

commentRouter.use(authMiddleware);

commentRouter.post("/", createCommentController);

commentRouter.get("/", getAllCommentsController);

commentRouter.get("/task", getCommentByTaskIdController);

commentRouter.get("/:id", getCommentByIdController);

commentRouter.patch("/:id", updateCommentByIdController);

commentRouter.delete("/:id", deleteCommentController);

export default commentRouter;
