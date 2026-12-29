import { Comment } from "../model/index.js";
import HttpError from "../middleware/httpError.js";

const createComment = async ({ createdByUserId, taskId, description }) => {
  try {
    const comment = await Comment.create({
      description: description.trim(),
      createdByUserId,
      taskId,
    });
    return comment;
  } catch (err) {
    throw new HttpError(503, "COMMENT_CREATION_FAILED", err.message);
  }
};

const getAllComments = async () => {
  try {
    const comments = await Comment.findAll();
    return comments;
  } catch (err) {
    throw new HttpError(503, "COMMENTS_FETCHING_FAILED", err.message);
  }
};

const getCommentById = async (id) => {
  try {
    if (!id) {
      throw new HttpError(400, "INVALID_COMMENT_ID", "COMMENT ID is required");
    }
    const comment = await Comment.findByPk(id);
    if (!comment) {
      throw new HttpError(404, "COMMENT_NOT_FOUND", "Comment not found");
    }
    return comment;
  } catch (err) {
    throw new HttpError(503, "COMMENT_FETCHING_FAILED", err.message);
  }
};

const getCommentByTaskId = async (taskId) => {
  try {
    if (!taskId) {
      throw new HttpError(400, "INVALID_TASK_ID", "TASK ID is required");
    }
    const comment = await Comment.findAll({
      where: {
        taskId: taskId,
      },
    });
    if (!comment) {
      throw new HttpError(
        404,
        "COMMENT_NOT_FOUND_ON_THIS_TASK",
        "Comment not found on this task",
      );
    }
    return comment;
  } catch (err) {
    throw new HttpError(503, "COMMENT_FETCHING_FAILED", err.message);
  }
};

const updateCommentById = async ({ id, description }) => {
  try {
    if (!id) {
      throw new HttpError(400, "INVALID_COMMENT_ID", "Comment ID is required");
    }

    const comment = await Comment.findByPk(id);

    if (!comment) {
      throw new HttpError(404, "COMMENT_NOT_FOUND", "Comment not found");
    }

    const updatedComment = await comment.update({
      description,
    });

    return updatedComment;
  } catch (err) {
    throw new HttpError(503, "COMMENT_UPDATION_FAILED", err.message);
  }
};

const deleteComment = async (id) => {
  try {
    if (!id) {
      throw new HttpError(400, "INVALID_COMMENT_ID", "Comment ID is required");
    }

    const comment = await Comment.findByPk(id);

    if (!comment) {
      throw new HttpError(404, "COMMENT_NOT_FOUND", "Comment not found");
    }

    await comment.destroy();

    return comment;
  } catch (err) {
    throw new HttpError(503, "COMMENT_DELETION_FAILED", err.message);
  }
};

export {
  createComment,
  getAllComments,
  getCommentById,
  getCommentByTaskId,
  updateCommentById,
  deleteComment,
};
