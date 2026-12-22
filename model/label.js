import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import Board from "./board.js";
import Task from "./task.js";

const Label = sequelize.define(
  "Label",
  {
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      autoIncrement: true,
    },
    title: {
      type: DataTypes.STRING(10),
      allowNull: false,
    },
    description: {
      type: DataTypes.STRING(50),
    },
  },
  {
    // Other model options go here
    tableName: "labels",
    timestamps: true, // createdAt & updatedAt
  },
);

Board.belongsToMany(Label, {
  through: "board_labels",
  foreignKey: "boardId",
  otherKey: "labelId",
});
Label.belongsToMany(Board, {
  through: "board_labels",
  foreignKey: "labelId",
  otherKey: "boardId",
});

Task.belongsToMany(Label, {
  through: "task_labels",
  foreignKey: "taskId",
  otherKey: "labelId",
});
Label.belongsToMany(Task, {
  through: "task_labels",
  foreignKey: "labelId",
  otherKey: "taskId",
});

export default Label;
