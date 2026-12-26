import express from "express";
import { validate } from "../middleware/validate.js";
import {
  userRegisterSchema,
  userLoginSchema,
} from "../validations/uservalidation.js";
import {
  userRegisterController,
  userLoginController,
  userLogoutController,
  currentUserController,
} from "../controller/userController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const userRouter = express.Router();

// userRouter.use(authMiddleware);

userRouter.post(
  "/register",
  validate(userRegisterSchema),
  userRegisterController,
);
userRouter.get("/me", authMiddleware, currentUserController);
userRouter.post("/login", validate(userLoginSchema), userLoginController);
userRouter.post("/logout", authMiddleware, userLogoutController);

export default userRouter;
