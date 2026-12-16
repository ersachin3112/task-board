import User from "../model/user";
import HttpError from "../middleware/httpError.js";

const createUser = async ({ name, email, password }) => {
  try {
    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
      where: { email: normalizedEmail },
    });

    if (existingUser) {
      throw new HttpError(
        409,
        "EMAIL_ALREADY_REGISTERED",
        "Email is already registered.",
      );
    }

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
    });
  } catch (err) {
    throw new HttpError(503, "USER_CREATION_FAILED", err.message);
  }

  //User.create();
};

const deleteUser = () => {};

const getUser = () => {};

const updateUser = () => {};

const getAllUsers = () => {};

export { createUser, deleteUser, getUser, updateUser, getAllUsers };
