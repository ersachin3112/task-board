import {
  createTask,
  bulkCreateTasks,
  getAllTasks,
  getTaskById,
  updateTaskById,
  deleteTask,
  addLabelToTask,
} from "../service/task.js";

const createTaskController = async (req, res) => {
  try {
    const task = await createTask(req.body);

    res.status(200).json({
      status: 200,
      message: "task created",
      task,
    });
  } catch (err) {
    res.status(503).json({
      message: err.message,
    });
  }
};

const bulkCreateTasksController = async (req, res) => {
  try {
    const isBulk = Array.isArray(req.body);

    if (req.body.length === 0) {
      return res.status(400).json({
        message: "no task provided",
      });
    }

    const rows = [];
    for (let i = 0; i < req.body.length; i++) {
      rows.push({
        title: req.body[i].title,
        description: req.body[i].description,
        status: req.body[i].status,
        boardId: req.body[i].boardId,
      });
    }

    const tasks = await bulkCreateTasks(rows);

    res.status(200).json({
      status: 200,
      message: isBulk ? "tasks are created" : "task created",
      tasks: isBulk ? tasks : tasks[0],
    });
  } catch (err) {
    res.status(503).json({
      message: err.message,
    });
  }
};

const getAllTasksController = async (req, res) => {
  const {
    search,
    status,
    page = 1,
    limit = 5,
  } = req.validated?.query ?? req.query;
  try {
    // tasks fetched
    const { tasks, count } = await getAllTasks({ search, status, page, limit });

    res.status(200).json({
      status: 200,
      message: "tasks fetched",
      page,
      limit,
      count,
      tasks,
    });
  } catch (err) {
    // tasks fetching failed
    res.status(503).json({
      message: err.message,
    });
  }
};

const getTaskByIdController = async (req, res) => {
  try {
    const task = await getTaskById(req.params.id);

    if (!task) {
      return res.status(404).json({
        status: 404,
        message: "task not found",
      });
    }

    res.status(200).json({
      status: 200,
      message: "task fetched",
      task,
    });
  } catch (err) {
    res.status(503).json({
      message: err.message,
    });
  }
};

const updateTaskByIdController = async (req, res) => {
  try {
    //  const updatedTask = await updateTaskById(req.params.id, req.body);
    const { title, description, status } = req.body;

    const updatedTask = await updateTaskById({
      id: req.params.id,
      title,
      description,
      status,
    });
    res.status(200).json({
      status: 200,
      message: "task updated",
      task: updatedTask,
    });
  } catch (err) {
    res.status(503).json({
      message: err.message,
    });
  }
};

const deleteTaskController = async (req, res) => {
  try {
    await deleteTask(req.params.id);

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

const addLabelToTaskController = async (req, res) => {
  try {
    const task = await addLabelToTask(req.params.id, req.body.labelId);

    res.status(200).json({
      status: 200,
      message: "label added to task",
      task,
    });
  } catch (err) {
    res.status(503).json({
      message: err.message,
    });
  }
};

export {
  createTaskController,
  bulkCreateTasksController,
  getAllTasksController,
  getTaskByIdController,
  updateTaskByIdController,
  deleteTaskController,
  addLabelToTaskController,
};
