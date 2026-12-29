import { Board } from "../model/index.js";
import HttpError from "../middleware/httpError.js";

const createBoard = async ({ title, createdByUserId }) => {
  try {
    const board = await Board.create({
      title: title.trim(),
      createdByUserId,
    });
    return board;
  } catch (err) {
    throw new HttpError(503, "BOARD_CREATION_FAILED", err.message);
  }
};

const getBoardbyId = async (id, userId) => {
  try {
    const board = await Board.findOne({
      where: {
        createdByUserId: userId,
        id,
      },
    });
    return board;
  } catch (err) {
    throw new HttpError(503, "BOARD_FETCHING_FAILED", err.message);
  }
};

const getAllBoards = async (userId) => {
  try {
    const boards = await Board.findAll({
      where: {
        createdByUserId: userId, // Assuming req.user.id is available in the context
      },
    });

    return boards;
  } catch (err) {
    throw new HttpError(503, "BOARD_FETCHING_FAILED", err.message);
  }
};

const deleteBoardById = async (id, userId) => {
  try {
    if (!id) {
      throw new HttpError(400, "INVALID_BOARD_ID", "Board ID is required");
    }

    const board = await getBoardbyId(id, userId);

    if (!board) {
      throw new HttpError(400, "BOARD_NOT_FOUND", "Board not found");
    }

    board.destroy();
  } catch (err) {
    throw new HttpError(503, "BOARD_FETCHING_FAILED", err.message);
  }
};

export { createBoard, getBoardbyId, getAllBoards, deleteBoardById };
