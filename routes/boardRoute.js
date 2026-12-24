import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { validate } from "../middleware/validate.js";
import {
  createBoardSchema,
  getBoardByIdSchema,
} from "../validations/boardValidation.js";
import {
  createBoardController,
  getBoardByIdController,
  getAllBoardsController,
} from "../controller/boardController.js";

const boardRouter = express.Router();

boardRouter.use(authMiddleware);

boardRouter.post("/", validate(createBoardSchema), createBoardController);
boardRouter.get("/", getAllBoardsController);
boardRouter.get("/:id", validate(getBoardByIdSchema), getBoardByIdController);

export default boardRouter;
