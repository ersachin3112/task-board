import Task from "../model/task.js";
import HttpError from "../middleware/httpError.js";
import Label from "../model/label.js";
import Board from "../model/board.js";
import { Op } from "sequelize";

const createTask = async ({ title, description, status, boardId }) => {
  try {
    const task = await Task.create({
      title: title.trim(),
      description: description.trim(),
      status,
      boardId,
    });
    return task;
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

const getAllTasks = async ({ search, status, page = 1, limit = 5 }) => {
  try {
    let where = {};

    if (search) {
      where = {
        [Op.or]: {
          title: {
            [Op.like]: `%${search}%`,
          },
          description: {
            [Op.like]: `%${search}%`,
          },
        },
      };
    }

    if (status) {
      where = {
        // status: {
        //   [Op.eq]: status,
        // },
        ...where,
        status,
      };
    }

    const offset = (page - 1) * limit;

    const tasks = await Task.findAndCountAll({
      where,
      include: {
        model: Label,
        model: Board,
        attributes: [],
        where: {
          createdByUserId: 1,
        },
      },
      limit,
      offset,
    });
    return { tasks: tasks.rows, count: tasks.count }; // tasks;
  } catch (err) {
    throw new HttpError(503, "TASK_FETCHING_FAILED", err.message);
  }
};

const getTaskById = async (id) => {
  try {
    if (!id) {
      throw new HttpError(400, "INVALID_TASK_ID", "Task ID is required");
    }
    const task = await Task.findByPk(id, {
      include: {
        model: Label,
      },
    });
    if (!task) {
      throw new HttpError(404, "TASK_NOT_FOUND", "Task not found");
    }
    return task;
  } catch (err) {
    throw new HttpError(503, "TASK_FETCHING_FAILED", err.message);
  }
};

//updateTaskByID({id:2,title:"milk",description:"hf",status:"jkb"})
const updateTaskById = async ({ id, title, description, status }) => {
  try {
    if (!id) {
      throw new HttpError(400, "INVALID_TASK_ID", "Task ID is required");
    }

    const task = await Task.findByPk(id);

    if (!task) {
      throw new HttpError(404, "TASK_NOT_FOUND", "Task not found");
    }

    const updatedTask = await task.update({
      title: title,
      description: description,
      status: status,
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

const addLabelToTask = async (taskId, labelId) => {
  try {
    if (!taskId) {
      throw new HttpError(400, "INVALID_TASK_ID", "Task ID is required");
    }
    if (!labelId) {
      throw new HttpError(400, "INVALID_LABEL_ID", "Label ID is required");
    }

    const task = await Task.findByPk(taskId);
    if (!task) {
      throw new HttpError(404, "TASK_NOT_FOUND", "Task not found");
    }

    const label = await Label.findByPk(labelId);
    if (!label) {
      throw new HttpError(404, "LABEL_NOT_FOUND", "Label not found");
    }

    await task.addLabel(label);

    return task;
  } catch (err) {
    throw new HttpError(503, "TASK_LABEL_FAILED", err.message);
  }
};

export {
  createTask,
  bulkCreateTasks,
  getAllTasks,
  getTaskById,
  updateTaskById,
  deleteTask,
  addLabelToTask,
};
