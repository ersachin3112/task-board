import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

//import Task from "./task.js";

const Board = sequelize.define(
  "Board",
  {
    // Model attributes are defined here
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    createdByUserId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      foreignKey: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  { tableName: "boards", name: { singular: "board", plural: "boards" } },
);

//Board.hasMany(Task, { foreignKey: "boardId" });
//Task.belongsTo(Board, { foreignKey: "boardId" });

export default Board;
