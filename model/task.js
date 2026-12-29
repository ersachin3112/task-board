import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Task = sequelize.define(
  "Task",
  {
    // Model attributes are defined here
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
      // allowNull defaults to true
    },
    status: {
      type: DataTypes.ENUM("todo", "in_progress", "done"),
      allowNull: false,
      defaultValue: "todo",
    },
    description: {
      type: DataTypes.TEXT,
    },
    boardId: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
  },
  { tableName: "tasks", name: { singular: "task", plural: "tasks" } },
);

export default Task;
