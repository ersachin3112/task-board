import express from "express";
import {
  createLabelController,
  getAllLabelsController,
  getLabelByIdController,
  updateLabelByIdController,
  deleteLabelController,
} from "../controller/labelController.js";

import { validate } from "../middleware/validate.js";

import {
  createLabelSchema,
  labelIdParamSchema,
  updateLabelByIdSchema,
} from "../validations/labelValidation.js";

import authMiddleware from "../middleware/authMiddleware.js";

const labelRouter = express.Router();

labelRouter.use(authMiddleware);

labelRouter.post("/", validate(createLabelSchema), createLabelController);

labelRouter.get("/", getAllLabelsController);

labelRouter.get("/:id", validate(labelIdParamSchema), getLabelByIdController);

labelRouter.patch(
  "/:id",
  validate(updateLabelByIdSchema),
  updateLabelByIdController,
);

labelRouter.delete("/:id", validate(labelIdParamSchema), deleteLabelController);

export default labelRouter;
