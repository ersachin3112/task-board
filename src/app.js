import express from "express";
import sequelize from "../config/db.js";
import taskRouter from "../routes/taskRoute.js";
import userRouter from "../routes/userRoute.js";
import healthRouter from "../routes/healthRoute.js";
import boardRouter from "../routes/boardRoute.js";
import commentRouter from "../routes/commentRoute.js";
import labelRouter from "../routes/labelRoute.js";

const port = 3000;
const app = express();

app.use(express.json());

app.use("/task", taskRouter);
app.use("/user", userRouter);
app.use("/health", healthRouter);
app.use("/board", boardRouter);
app.use("/comment", commentRouter);
app.use("/label", labelRouter);

async function startServer() {
  try {
    await sequelize.authenticate();
    console.log("Sequelize connected to PostgreSQL: taskboard");

    // await sequelize.sync({ alter: true });
    // console.log("Models synchronized with database");

    app.listen(port, (err) => {
      if (err) {
        throw new Error(err);
      }
      console.log(`Example app listening on port ${port}`);
    });
  } catch (err) {
    console.error("Unable to start server:", err);
    process.exit(1);
  }
}

startServer();
