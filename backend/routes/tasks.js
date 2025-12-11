/**
 * @file routes/tasks.js
 * @description All Task CRUD API routes for Task Tracker application.
 */

const express = require("express");
const router = express.Router();

const taskController = require("../controllers/taskController");

/**
 * GET all tasks (with optional filter)
 */
router.get("/", taskController.getTasks);

/**
 * GET single task by ID
 */
router.get("/:id", taskController.getTaskById);

/**
 * Create new task
 */
router.post("/", taskController.createTask);

/**
 * Update task completely
 */
router.put("/:id", taskController.updateTask);

/**
 * Toggle or explicitly update completion
 */
router.patch("/:id/complete", taskController.toggleComplete);

/**
 * Delete task
 */
router.delete("/:id", taskController.deleteTask);

module.exports = router;
