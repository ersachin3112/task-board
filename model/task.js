// Task
//id (pk)   //title (varchar)  // status (varchar)// description (varchar)// createdAt
//  (Date)

import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Task = sequelize.define(
  "Task",
  {
    // Model attributes are defined here
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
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
      // allowNull defaults to true
    },
    description: {
      type: DataTypes.STRING,
      // allowNull defaults to true
    },
    boardId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      foreignKey: true,
    },
  },
  {
    // Other model options go here
    tableName: "tasks",
    timestamps: true, // createdAt & updatedAt
  },
);

// `sequelize.define` also returns the model
console.log(Task === sequelize.models.Task); // true

export default Task;
