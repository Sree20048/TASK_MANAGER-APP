// backend/controllers/taskController.js
const Task = require("../models/task");
const { generateId } = require("../utils/helpers");

// GET tasks
const getTasks = (req, res) => {
  const userId = req.user?.id;
  const tasks = Task.getAllTasks().filter(t => t.userId === userId);
  res.status(200).json(tasks);
};

// ADD task
const addTask = (req, res) => {
  const { title, description, dueDate } = req.body;
  const tasks = Task.getAllTasks();
  const newTask = {
    id: generateId(),
    userId: req.user.id,
    title,
    description,
    dueDate,
    completed: false
  };
  tasks.push(newTask);
  Task.saveAllTasks(tasks);
  res.status(201).json({ message: "Task added", task: newTask });
};

// UPDATE task
const updateTask = (req, res) => {
  const { id } = req.params;
  const { title, description, dueDate, completed } = req.body;
  const tasks = Task.getAllTasks();
  const index = tasks.findIndex(t => t.id === id && t.userId === req.user.id);
  if (index === -1) return res.status(404).json({ error: "Task not found" });

  tasks[index] = { ...tasks[index], title, description, dueDate, completed };
  Task.saveAllTasks(tasks);
  res.status(200).json({ message: "Task updated", task: tasks[index] });
};

// DELETE task
const deleteTask = (req, res) => {
  const { id } = req.params;
  let tasks = Task.getAllTasks();
  const task = tasks.find(t => t.id === id && t.userId === req.user.id);
  if (!task) return res.status(404).json({ error: "Task not found" });

  tasks = tasks.filter(t => t.id !== id || t.userId !== req.user.id);
  Task.saveAllTasks(tasks);
  res.status(200).json({ message: "Task deleted" });
};

// ✅ Export all functions as an object
module.exports = {
  getTasks,
  addTask,
  updateTask,
  deleteTask
};