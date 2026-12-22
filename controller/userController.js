import { registerUser, loginUser, logoutUser } from "../service/user.js";

const userRegisterController = async (req, res) => {
  try {
    const user = await registerUser(req.body);
    res.status(201).json({
      message: "User registered successfully.",
      user,
    });
  } catch (err) {
    res.status(err.statusCode || 503).json({ message: err.message });
  }
};

const userLoginController = async (req, res) => {
  try {
    const { token, user } = await loginUser(req.body);
    res.status(200).json({
      message: "Login successful.",
      token,
      user,
    });
  } catch (err) {
    res.status(err.statusCode || 503).json({ message: err.message });
  }
};

const userLogoutController = async (req, res) => {
  try {
    const result = await logoutUser();
    res.status(200).json(result);
  } catch (err) {
    res.status(err.statusCode || 503).json({ message: err.message });
  }
};

export { userRegisterController, userLoginController, userLogoutController };
