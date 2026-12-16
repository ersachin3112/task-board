"use strict";

/** @type {import('sequelize-cli').Migration} */

import { DataTypes } from "sequelize";

export default {
  async up(queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */
    await queryInterface.addColumn("tasks", "boardId", {
      type: DataTypes.INTEGER,
      allowNull: true,
      foreignKey: true,
    });
  },

  async down(queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
    await queryInterface.removeColumn("tasks", "boardId");
  },
};
