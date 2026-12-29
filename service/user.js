import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { User } from "../model/index.js";
import HttpError from "../middleware/httpError.js";

const SALT_ROUNDS = 10;

const registerUser = async ({ name, email, password }) => {
  if (!name || !email || !password) {
    const err = new Error("Name, email, and password are required.");
    err.statusCode = 400;
    throw err;
  }

  const normalizedEmail = email.trim().toLowerCase();
  const existingUser = await User.findOne({
    where: { email: normalizedEmail },
  });
  if (existingUser) {
    const err = new Error("Email is already registered.");
    err.statusCode = 409;
    throw err;
  }

  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
  const user = await User.create({
    name: name.trim(),
    email: normalizedEmail,
    password: hashedPassword,
  });

  return { id: user.id, name: user.name, email: user.email };
};

const loginUser = async ({ email, password }) => {
  if (!email || !password) {
    const err = new Error("Email and password are required.");
    err.statusCode = 400;
    throw err;
  }

  const normalizedEmail = email.trim().toLowerCase();
  const user = await User.findOne({ where: { email: normalizedEmail } });
  if (!user) {
    const err = new Error("Invalid email or password.");
    err.statusCode = 401;
    throw err;
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    const err = new Error("Invalid email or password.");
    err.statusCode = 401;
    throw err;
  }

  const token = jwt.sign(
    { id: user.id, email: user.email },
    process.env.SECRET,
    { expiresIn: "1d" },
  );

  return {
    token,
    user: { id: user.id, name: user.name, email: user.email },
  };
};

const logoutUser = async () => {
  return { message: "Logout successful." };
};

const getUserById = async (id) => {
  if (!id) {
    throw new HttpError(400, "INVALID_USER_ID", "ID is required");
  }
  const user = await User.findByPk(id);
  return user;
};

export { registerUser, loginUser, logoutUser, getUserById };
