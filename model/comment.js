import { DataTypes } from "sequelize";

import sequelize from "../config/db.js";
import Task from "./task.js";
import User from "./user.js";

const Comment = sequelize.define(
  "Comment",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    createdByUserId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      foreignKey: true,
      references: { model: "users", key: "id" },
      onDelete: "CASCADE",
    },
    taskId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      foreignKey: true,
      references: { model: "tasks", key: "id" },
      onDelete: "CASCADE",
    },
    description: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    tableName: "comments",
    timestamps: true,
  },
);

Comment.belongsTo(Task, { foreignKey: "taskId" });
Task.hasMany(Comment, { foreignKey: "taskId" });

Comment.belongsTo(User, { foreignKey: "createdByUserId" });

export default Comment;
