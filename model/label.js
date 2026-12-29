import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Label = sequelize.define(
  "Label",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    title: { type: DataTypes.STRING(50), allowNull: false },
    description: { type: DataTypes.STRING },
  },
  { tableName: "labels", name: { singular: "label", plural: "labels" } },
);

export default Label;
