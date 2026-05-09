const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();
app.use(express.json());

const User = require("./models/User");
const Task = require("./models/Task");

// CREATE USER
app.post("/users", async (req, res) => {
  const user = await User.create(req.body);
  res.json(user);
});

// CREATE TASK
app.post("/tasks", async (req, res) => {
  const task = await Task.create(req.body);
  res.json(task);
});

// GET TASKS WITH USER DATA (POPULATE)
app.get("/tasks", async (req, res) => {
  const tasks = await Task.find().populate("userId");
  res.json(tasks);
});

app.listen(process.env.PORT, () => {
  console.log("Server running");
});