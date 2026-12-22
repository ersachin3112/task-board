import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  createBoardController,
  getBoardByIdController,
  getAllBoardsController,
} from "../controller/boardController.js";

const boardRouter = express.Router();

boardRouter.use(authMiddleware);

boardRouter.post("/", createBoardController);
boardRouter.get("/:id", getBoardByIdController);
boardRouter.get("/", getAllBoardsController);

export default boardRouter;
