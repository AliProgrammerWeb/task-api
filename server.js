const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());

let tasks = [];

app.get("/", (req, res) => {
  res.send("welcome to my first api");
});

app.get("/about", (req, res) => {
  res.send("this is about page");
});

app.get("/api/info", (req, res) => {
  res.json({
    name: "task api",
    version: "1.0.0",
    author: "Ali",
  });
});

app.get("/api/task/:id", (req, res) => {
  const taskId = +req.params.id;

  const idIsValid = Number.isInteger(taskId) && taskId > 0;

  if (idIsValid) {
    res.json({
      message: "task found",
      id: taskId,
    });
  } else {
    res.status(400).json({
      message: "id must be a number or more than 0",
    });
  }
});

app.post("/api/tasks", (req, res) => {
  const title = req.body.title;
  if (typeof title != "string" || !title.trim()) {
    return res.status(400).json({
      message: "A valid title must be provided",
    });
  }
  const newTask = {
    title: req.body.title.trim(),
    id: req.body.id,
    completed: req.body.completed,
  };
  tasks.push(newTask);
  res.status(201).json({
    message: "your task is received successfully",
    title,
  });
});

app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

app.listen(port, () => {
  console.log(`server is running on port ${port}`);
});
