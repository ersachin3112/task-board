import express from "express";
import Board from "../model/board.js";
import authMiddleware from "../middleware/authMiddleware.js";

const boardRouter = express.Router();

boardRouter.use(authMiddleware);

boardRouter.post("/", async (req, res) => {
  try {
    // inserting single board
    const board = await Board.create({
      title: req.body.title,
      createdByUserId: req.user.id,
    });

    res.status(200).json({
      status: 200,
      message: "board created",
      board,
    });
  } catch (err) {
    // board creation failed
    res.status(503).json({
      message: err.message,
    });
  }
});

boardRouter.get("/", async (req, res) => {
  try {
    // all boards fetched
    const boards = await Board.findAll();

    res.status(200).json({
      status: 200,
      message: "boards fetched",
      boards,
    });
  } catch (err) {
    //Boards fetching failed
    res.status(503).json({
      message: err.message,
    });
  }
});

export default boardRouter;
