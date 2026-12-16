import Task from "../model/task.js";
import HttpError from "../middleware/httpError.js";

const createTask = async ({ title, description, status, boardId }) => {
  try {
    const task = await Task.create({
      title: title.trim(),
      description: description.trim(),
      status,
      boardId,
    });
  } catch (err) {
    throw new HttpError(503, "TASK_CREATION_FAILED", err.message);
  }
};

const bulkCreateTasks = async (tasksData) => {
  try {
    if (!Array.isArray(tasksData) || tasksData.length === 0) {
      return [];
    }

    const formattedTasks = tasksData.map(
      ({ title, description, status, boardId }) => ({
        title: title.trim(),
        description: description?.trim() ?? "",
        status,
        boardId,
      }),
    );

    const tasks = await Task.bulkCreate(formattedTasks, { validate: true });
    return tasks;
  } catch (err) {
    throw new HttpError(503, "TASKS_CREATION_FAILED", err.message);
  }
};

const getAllTasks = async () => {
  try {
    const tasks = await Task.findAll();
    return tasks;
  } catch (err) {
    throw new HttpError(503, "TASK_FETCHING_FAILED", err.message);
  }
};

const getTaskById = async (id) => {
  try {
    if (!id) {
      throw new HttpError(400, "INVALID_TASK_ID", "Task ID is required");
    }
    const task = await Task.findByPk(id);
    if (!task) {
      throw new HttpError(404, "TASK_NOT_FOUND", "Task not found");
    }
    return task;
  } catch (err) {
    throw new HttpError(503, "TASK_FETCHING_FAILED", err.message);
  }
};

const updateTaskById = async (id) => {
  try {
    if (!id) {
      throw new HttpError(400, "INVALID_TASK_ID", "Task ID is required");
    }

    const task = await Task.findByPk(id);

    if (!task) {
      throw new HttpError(404, "TASK_NOT_FOUND", "Task not found");
    }

    const updatedTask = await task.update({
      title: task.title,
      description: task.description,
      status: task.status,
    });

    return updatedTask;
  } catch (err) {
    throw new HttpError(503, "TASK_UPDATION_FAILED", err.message);
  }
};

const deleteTask = async (id) => {
  try {
    if (!id) {
      throw new HttpError(400, "INVALID_TASK_ID", "Task ID is required");
    }

    const task = await Task.findByPk(id);

    if (!task) {
      throw new HttpError(404, "TASK_NOT_FOUND", "Task not found");
    }

    await task.destroy();

    return task;
  } catch (err) {
    throw new HttpError(503, "TASK_DELETION_FAILED", err.message);
  }
};

export {
  createTask,
  bulkCreateTasks,
  getAllTasks,
  getTaskById,
  updateTaskById,
  deleteTask,
};
