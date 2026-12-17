import Board from "../model/board";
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

const getBoardbyId = async (id) => {
  try {
    const board = await Board.findByPk(id);
    return board;
  } catch (err) {
    throw new HttpError(503, "BOARD_FETCHING_FAILED", err.message);
  }
};

const getAllBoards = async () => {
  try {
    const boards = await Board.findAll();
    return boards;
  } catch (err) {
    throw new HttpError(503, "BOARD_FETCHING_FAILED", err.message);
  }
};

export { createBoard, getBoardbyId, getAllBoards };
