import express from "express";
import sequelize from "../config/db.js";


const healthRouter = express.Router();

healthRouter.get("/", async (req, res) => {
    try {
    await sequelize.authenticate();
    res.status(200).json({
    status: 200,
    message: "connected successfully",
});
    } catch (err) {
    res.status(503).json({
    status: 503,
    message: err.message,
    });
    }
});

export default healthRouter;