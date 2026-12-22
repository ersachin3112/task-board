import express from "express";
import {
  userRegisterController,
  userLoginController,
  userLogoutController,
} from "../controller/userController.js";

const userRouter = express.Router();

userRouter.post("/register", userRegisterController);
userRouter.post("/login", userLoginController);
userRouter.post("/logout", userLogoutController);

export default userRouter;
