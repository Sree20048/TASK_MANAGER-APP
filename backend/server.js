// backend/server.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

// Routes
const authRoutes = require("./routes/authRoutes");   // Auth routes
const taskRoutes = require("./routes/taskRoutes");   // Task routes

// Middleware
app.use(cors());
app.use(express.json());  // Parse JSON bodies

// Serve static files from frontend directory
app.use(express.static(path.join(__dirname, "../frontend")));

// API Endpoints
app.use("/api/auth", authRoutes);     // /api/auth/signup, /api/auth/login
app.use("/api/tasks", taskRoutes);    // /api/tasks GET/POST/PUT/DELETE

// Default route - serve index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

// Start server
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});