//User

//id (pk)  //name (varchar)     //email (email).  //password (varchar)

import { DataTypes } from "sequelize";

import sequelize from "../config/db.js";

import Board from "./board.js";

const User = sequelize.define(
  "User",
  {
    // Model attributes are defined here
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING(150),
      allowNull: false,
      // allowNull defaults to true
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },

      // allowNull defaults to true
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,

      // allowNull defaults to true
    },
  },
  {
    // Other model options go here
    tableName: "users",
    timestamps: true, // createdAt & updatedAt
  },
);

// `sequelize.define` also returns the model
console.log(User === sequelize.models.User); // true

User.hasMany(Board, { foreignKey: "createdByUserId" });
Board.belongsTo(User, { foreignKey: "createdByUserId" });

export default User;

export { sequelize };
