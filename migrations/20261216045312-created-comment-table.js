"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */
    await queryInterface.createTable(
      "comments",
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
          references: { model: "User", key: "id" },
          onDelete: "CASCADE",
        },
        taskId: {
          type: DataTypes.INTEGER,
          allowNull: false,
          foreignKey: true,
          references: { model: "Task", key: "id" },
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
  },

  async down(queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
  },
};
