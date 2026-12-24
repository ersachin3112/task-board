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
} from "../controller/userController.js";

const userRouter = express.Router();

userRouter.post(
  "/register",
  validate(userRegisterSchema),
  userRegisterController,
);
userRouter.post("/login", validate(userLoginSchema), userLoginController);
userRouter.post("/logout", userLogoutController);

export default userRouter;
