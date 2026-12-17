import express from "express";
import sequelize from "../config/db.js";
import taskRouter from "../routes/taskRoute.js";
import userRouter from "../routes/userRoute.js";
import healthRouter from "../routes/healthRoute.js";
import boardRouter from "../routes/boardRoute.js";
import commentRouter from "../routes/commentRoute.js";
/*


import { error } from "node:console";
import bcrypt from "bcrypt";
import Task from "../model/task.js";
import User from "../model/user.js";
import jwt from "jsonwebtoken";

*/

const port = 3000;
const SALT_ROUNDS = 10;
const SECRET = process.env.SECRET;
const app = express();

app.use(express.json());

/*

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/health", (req, res) => {
  res.send("Health!");
});


*/

/*


app.get("/health/db", async (req, res) => {
  try {
    await sequelize.authenticate();
    res.status(200).json({
      status: 200,
      message: "connected successfully",
    });
  } catch (err) {
    res.status(503).json({
      status: 503,
      message: "not connected",
    });
  }
});



// create task
// get all tasks
// update a task
// get specefic task
// delete a task

//creating a task:::::::::::::::::::::::::

app.post("/task", async (req, res) => {
  try {
    // inserting single task
    const task = await Task.create({
      title: req.body.title,
      description: req.body.description,
    });

    res.status(200).json({
      status: 200,
      message: "task created",
      task,
    });
  } catch (err) {
    // task creation failed
    res.status(503).json({
      message: err.message,
    });
  }
});

// inserting bulk tasks in an array of json:::::::::::::::

app.post("/task/bulk", async (req, res) => {
  try {
    //inserting bulk tasks as an array of json
    const isBulk = Array.isArray(req.body);

    if (req.body.length === 0) {
      return res.status(400).json({
        message: "no task provided",
      });
    }

    const rows = [];
    for (let i = 0; i < req.body.length; i++) {
      rows.push({
        title: req.body[i].title,
        description: req.body[i].description,
        status: req.body[i].status,
      });
    }
    const tasks = await Task.bulkCreate(rows);

    res.status(200).json({
      status: 200,
      message: isBulk ? "tasks are created" : "task created",
      tasks: isBulk ? tasks : tasks[0],
    });
  } catch (err) {
    res.status(503).json({
      message: err.message,
    });
  }
});

//// getting all tasks ::::::::::::::::::::::::

app.get("/task", async (req, res) => {
  try {
    // tasks fetched
    const tasks = await Task.findAll();

    res.status(200).json({
      status: 200,
      message: "tasks fetched",
      tasks,
    });
  } catch (err) {
    // tasks fetching failed
    res.status(503).json({
      message: err.message,
    });
  }
});

///// updating a task by primary key ie: id. ::::::::::::::::::

app.patch("/task/:id", async (req, res) => {
  try {
    const task = await Task.findByPk(req.params.id);

    if (!task) {
      return res.status(404).json({
        status: 404,
        message: "task not found",
      });
    }

    await task.update({
      title: req.body.title ?? task.title,
      description: req.body.description ?? task.description,
      status: req.body.status ?? task.status,
    });

    return res.status(200).json({
      status: 200,
      message: "task updated",
      task,
    });
  } catch (err) {
    // can't update
    res.status(503).json({
      message: err.message,
    });
  }
});

////// getting a specefic task ::::::::::

app.get("/task/:id", async (req, res) => {
  try {
    //get specefic task

    const task = await Task.findByPk(req.params.id);

    if (!task) {
      return res.status(404).json({
        status: 404,
        message: "task not found",
      });
    }

    return res.status(200).json({
      status: 200,
      message: "task fetched",
      task,
    });
  } catch (err) {
    res.status(503).json({
      message: err.message,
    });
  }
});

/////// deleting a task :::::::::::::

app.delete("/task/:id", async (req, res) => {
  try {
    const task = await Task.findByPk(req.params.id);

    if (!task) {
      return res.status(404).json({
        status: 404,
        message: "task not found",
      });
    }

    await task.destroy();

    return res.status(200).json({
      status: 200,
      message: "task deleted",
    });
  } catch (err) {
    res.status(503).json({
      message: err.message,
    });
  }
});

/////// Register API :::::::::::::::::::

app.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ message: "Name, email, and password are required." });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
      where: { email: normalizedEmail },
    });

    if (existingUser) {
      return res.status(409).json({ message: 'Email is already registered.' });
    }

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
    });

    res.status(201).json({
      message: 'User registered successfully.',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      }
  })


  } catch (err) {
    res.status(503).json({
      message: err.message,
    });
  }
});


////// Login API :::::::::::::::::::

app.post("/login", async (req, res) => {
try{
  const { email, password } = req.body;

  if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const user = await User.findOne({
      where: { email: normalizedEmail },
    });

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      message: "Login successful.",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
      });


}catch(err){
res.status(503).json({
      message: err.message,
    });
}

}
)


/////// Logout API :::::::::::::::::::::::

app.post("/logout", (req, res) => {

 
    res.status(200).json({
    message: "Logout successful.",
    token
  });
});





*/

app.use("/task", taskRouter);
app.use("/user", userRouter);
app.use("/health", healthRouter);
app.use("/board", boardRouter);
app.use("/comment", commentRouter);

async function startServer() {
  try {
    await sequelize.authenticate();
    console.log("Sequelize connected to PostgreSQL: taskboard");

    await sequelize.sync({ alter: true });
    console.log("Models synchronized with database");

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
