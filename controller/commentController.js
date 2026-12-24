import {
  createComment,
  getAllComments,
  getCommentById,
  getCommentByTaskId,
  updateCommentById,
  deleteComment,
} from "../service/comment.js";

const createCommentController = async (req, res) => {
  try {
    const { description, taskId } = req.body;
    const comment = await createComment({
      description,
      taskId,
      createdByUserId: req.user.id,
    });
    res.status(200).json({
      status: 200,
      message: "comment created",
      comment,
    });
  } catch (err) {
    res.status(503).json({
      message: err.message,
    });
  }
};

const getAllCommentsController = async (req, res) => {
  try {
    const comments = await getAllComments();

    res.status(200).json({
      status: 200,
      message: "comments fetched",
      comments,
    });
  } catch (err) {
    res.status(503).json({
      message: err.message,
    });
  }
};

const getCommentByIdController = async (req, res) => {
  try {
    const comment = await getCommentById(req.params.id);

    if (!comment) {
      return res.status(404).json({
        status: 404,
        message: "comment not found",
      });
    }

    res.status(200).json({
      status: 200,
      message: "comment fetched",
      comment,
    });
  } catch (err) {
    res.status(503).json({
      message: err.message,
    });
  }
};

const getCommentByTaskIdController = async (req, res) => {
  try {
    const comment = await getCommentByTaskId(req.query.taskId);

    if (!comment) {
      return res.status(404).json({
        status: 404,
        message: "comment on this Task not found",
      });
    }

    res.status(200).json({
      status: 200,
      message: "comment fetched",
      comment,
    });
  } catch (err) {
    res.status(503).json({
      message: err.message,
    });
  }
};

const updateCommentByIdController = async (req, res) => {
  try {
    const updatedComment = await updateCommentById({
      id: req.params.id,
      description: req.body.description,
    });

    res.status(200).json({
      status: 200,
      message: "comment updated",
      task: updatedComment,
    });
  } catch (err) {
    res.status(503).json({
      message: err.message,
    });
  }
};

const deleteCommentController = async (req, res) => {
  try {
    await deleteComment(req.params.id);

    res.status(200).json({
      status: 200,
      message: "task deleted",
    });
  } catch (err) {
    res.status(503).json({
      message: err.message,
    });
  }
};

export {
  createCommentController,
  getAllCommentsController,
  getCommentByIdController,
  getCommentByTaskIdController,
  updateCommentByIdController,
  deleteCommentController,
};
