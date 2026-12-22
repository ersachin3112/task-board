import express from "express";
import {
  createLabelController,
  getAllLabelsController,
  getLabelByIdController,
  updateLabelByIdController,
  deleteLabelController,
} from "../controller/labelController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const labelRouter = express.Router();

labelRouter.use(authMiddleware);

labelRouter.post("/", createLabelController);

labelRouter.get("/", getAllLabelsController);

labelRouter.get("/:id", getLabelByIdController);

labelRouter.patch("/:id", updateLabelByIdController);

labelRouter.delete("/:id", deleteLabelController);

export default labelRouter;
