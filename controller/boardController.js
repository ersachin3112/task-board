import { createBoard, getBoardbyId, getAllBoards } from "../service/board.js";

const createBoardController = async (req, res) => {
  try {
    const { title } = req.body;
    const board = await createBoard({ title, createdByUserId: req.user.id });

    res.status(200).json({
      status: 200,
      message: "board created",
      board,
    });
  } catch (err) {
    res.status(503).json({
      message: err.message,
    });
  }
};

const getBoardByIdController = async (req, res) => {
  try {
    const { id } = req.validated?.params ?? req.params;
    const board = await getBoardbyId(req.params.id);

    if (!board) {
      return res.status(404).json({
        status: 404,
        message: "board not found",
      });
    }

    res.status(200).json({
      status: 200,
      message: "board fetched",
      board,
    });
  } catch (err) {
    res.status(503).json({
      message: err.message,
    });
  }
};

const getAllBoardsController = async (req, res) => {
  try {
    const boards = await getAllBoards(req.user.id);

    res.status(200).json({
      status: 200,
      message: "boards fetched",
      boards,
    });
  } catch (err) {
    res.status(503).json({
      message: err.message,
    });
  }
};

export {
  createBoardController,
  getBoardByIdController,
  getAllBoardsController,
};
