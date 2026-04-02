// backend/routes/taskRoutes.js
const express = require("express");
const router = express.Router();

const taskController = require("../controllers/taskController"); // <- object with functions
const { authMiddleware } = require("../middleware/authMiddleware");

// Use each function as a callback
router.get("/", authMiddleware, taskController.getTasks);
router.post("/", authMiddleware, taskController.addTask);
router.put("/:id", authMiddleware, taskController.updateTask);
router.delete("/:id", authMiddleware, taskController.deleteTask);

module.exports = router;