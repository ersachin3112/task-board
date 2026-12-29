import { Sequelize } from "sequelize";
import "dotenv/config";

const isTestEnv = process.env.NODE_ENV === "test";

const sequelize = new Sequelize(
  isTestEnv ? process.env.TEST_DB_NAME : process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD || null,
  {
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT) || 5432,
    dialect: "postgres",
    logging: false, // Set to console.log if you want to inspect generated SQL
    define: { underscored: true },
  },
);

export default sequelize;
