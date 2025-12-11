/**
 * @file app.js
 * @description Entry point for Task Tracker backend server.
 * Sets up Express app, middleware, and routes.
 */

const express = require("express");
const cors = require("cors");
const tasksRouter = require("./routes/tasks");

const app = express();
const PORT = process.env.PORT || 4000;

// ========== Middlewares ==========
app.use(cors()); // Enable CORS for frontend requests
app.use(express.json()); // Parse JSON request bodies

// ========== Routes ==========
/**
 * Task-related routes
 * All task CRUD operations are handled inside the router
 * Example: /api/tasks
 */
app.use("/api/tasks", tasksRouter);

/**
 * @route GET /
 * @description Root route
 */
app.get("/", (req, res) => {
  res.json({ message: "Task Tracker API is running" });
});

// ========== For Start Server ==========
app.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`);
});
