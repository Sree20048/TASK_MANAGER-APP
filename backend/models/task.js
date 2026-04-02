// backend/models/Task.js
const { generateId, readJSON, writeJSON } = require("../utils/helpers");
const path = "tasks.json"; // data/tasks.json

// Get all tasks
function getAllTasks() {
  return readJSON(path);
}

// Save all tasks
function saveAllTasks(tasks) {
  writeJSON(path, tasks);
}

module.exports = {
  getAllTasks,
  saveAllTasks
};