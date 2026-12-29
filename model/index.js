import sequelize from "../config/db.js";
import User from "./user.js";
import Board from "./board.js";
import Task from "./task.js";
import Comment from "./comment.js";
import Label from "./label.js";

User.hasMany(Board, { foreignKey: "createdByUserId" });
Board.belongsTo(User, { foreignKey: "createdByUserId" });

Board.hasMany(Task, { foreignKey: "boardId" });
Task.belongsTo(Board, { foreignKey: "boardId" });

Task.hasMany(Comment, { foreignKey: "taskId" });
Comment.belongsTo(Task, { foreignKey: "taskId" });
Comment.belongsTo(User, { foreignKey: "createdByUserId" });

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

export { sequelize, User, Board, Task, Comment, Label };
