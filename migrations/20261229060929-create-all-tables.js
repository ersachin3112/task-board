const timestamps = (S) => ({
  created_at: { type: S.DATE, allowNull: false, defaultValue: S.fn("now") },
  updated_at: { type: S.DATE, allowNull: false, defaultValue: S.fn("now") },
});

const id = (S) => ({ type: S.INTEGER, primaryKey: true, autoIncrement: true });

const foreignKey = (S, table, extra = {}) => ({
  type: S.INTEGER,
  allowNull: false,
  references: { model: table, key: "id" },
  onDelete: "CASCADE",
  ...extra,
});

export default {
  async up(queryInterface, S) {
    await queryInterface.createTable("users", {
      id: id(S),
      name: { type: S.STRING(150), allowNull: false },
      email: { type: S.STRING, allowNull: false, unique: true },
      password: { type: S.STRING, allowNull: false },
      ...timestamps(S),
    });
    await queryInterface.createTable("boards", {
      id: id(S),
      created_by_user_id: foreignKey(S, "users"),
      title: { type: S.STRING, allowNull: false },
      ...timestamps(S),
    });
    await queryInterface.createTable("tasks", {
      id: id(S),
      board_id: foreignKey(S, "boards"),
      title: { type: S.STRING, allowNull: false },
      description: { type: S.TEXT },
      status: {
        type: S.ENUM("todo", "in_progress", "done"),
        allowNull: false,
        defaultValue: "todo",
      },
      ...timestamps(S),
    });
    await queryInterface.createTable("comments", {
      id: id(S),
      task_id: foreignKey(S, "tasks"),
      created_by_user_id: foreignKey(S, "users"),
      description: { type: S.TEXT, allowNull: false },
      ...timestamps(S),
    });
    await queryInterface.createTable("labels", {
      id: id(S),
      title: { type: S.STRING(50), allowNull: false },
      description: { type: S.STRING },
      ...timestamps(S),
    });
    await queryInterface.createTable("board_labels", {
      board_id: foreignKey(S, "boards", { primaryKey: true }),
      label_id: foreignKey(S, "labels", { primaryKey: true }),
      ...timestamps(S),
    });
    await queryInterface.createTable("task_labels", {
      task_id: foreignKey(S, "tasks", { primaryKey: true }),
      label_id: foreignKey(S, "labels", { primaryKey: true }),
      ...timestamps(S),
    });
  },

  async down(queryInterface) {
    const tables = [
      "task_labels",
      "board_labels",
      "labels",
      "comments",
      "tasks",
      "boards",
      "users",
    ];
    for (const table of tables) await queryInterface.dropTable(table);
    await queryInterface.sequelize.query(
      'DROP TYPE IF EXISTS "enum_tasks_status"',
    );
  },
};
