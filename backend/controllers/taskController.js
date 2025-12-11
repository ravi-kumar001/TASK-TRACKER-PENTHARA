/**
 * @file controllers/taskController.js
 * @description Handles all Task CRUD operations (logic only)
 */

const { readTasks, writeTasks, generateId } = require("../utils/helper");

/**
 * @route GET /api/tasks
 * @description Get all tasks, optionally filtered by status (all|completed|pending)
 */
exports.getTasks = (req, res) => {
    const tasks = readTasks();
    const status = (req.query.status || "all").toLowerCase();

    // Filtering based on query
    if (status === "completed") return res.json(tasks.filter(t => t.completed));
    if (status === "pending") return res.json(tasks.filter(t => !t.completed));

    res.json(tasks);
};

/**
 * @route GET /api/tasks/:id
 * @description Get a single task by ID
 */
exports.getTaskById = (req, res) => {
    const tasks = readTasks();
    const task = tasks.find(t => t.id === req.params.id);

    if (!task) return res.status(404).json({ message: "Task not found" });

    res.json(task);
};

/**
 * @route POST /api/tasks
 * @description Create a new task
 */
exports.createTask = (req, res) => {
    const tasks = readTasks();
    const { title, description } = req.body;

    // Validate title
    if (!title || typeof title !== "string") {
        return res.status(400).json({ message: "Title is required" });
    }

    // Create new task
    const newTask = {
        id: generateId(),
        title: title.trim(),
        description: description ? description.trim() : "",
        completed: false,
        createdAt: new Date().toISOString(),
    };

    tasks.unshift(newTask); // Add to top
    writeTasks(tasks);

    res.status(201).json(newTask);
};

/**
 * @route PUT /api/tasks/:id
 * @description Update title/description/completed status of a task
 */
exports.updateTask = (req, res) => {
    const tasks = readTasks();
    const index = tasks.findIndex(t => t.id === req.params.id);

    if (index === -1) {
        return res.status(404).json({ message: "Task not found" });
    }

    const { title, description, completed } = req.body;

    if (!title || typeof title !== "string") {
        return res.status(400).json({ message: "Title is required" });
    }

    // Update only editable fields
    tasks[index] = {
        ...tasks[index],
        title: title.trim(),
        description: description ? description.trim() : "",
        completed:
            typeof completed === "boolean" ? completed : tasks[index].completed,
        updatedAt: new Date().toISOString(),
    };

    writeTasks(tasks);
    res.json(tasks[index]);
};

/**
 * @route PATCH /api/tasks/:id/complete
 * @description Toggle task completion or explicitly set it
 */
exports.toggleComplete = (req, res) => {
    const tasks = readTasks();
    const index = tasks.findIndex(t => t.id === req.params.id);

    if (index === -1) {
        return res.status(404).json({ message: "Task not found" });
    }

    const { completed } = req.body;

    // If explicit boolean provided -> use it, else toggle
    tasks[index].completed =
        typeof completed === "boolean" ? completed : !tasks[index].completed;

    tasks[index].updatedAt = new Date().toISOString();

    writeTasks(tasks);
    res.json(tasks[index]);
};

/**
 * @route DELETE /api/tasks/:id
 * @description Deletes a task permanently
 */
exports.deleteTask = (req, res) => {
    const tasks = readTasks();
    const index = tasks.findIndex(t => t.id === req.params.id);

    if (index === -1)
        return res.status(404).json({ message: "Task not found" });

    const removedTask = tasks.splice(index, 1)[0];
    writeTasks(tasks);

    res.json({ message: "Deleted successfully", task: removedTask });
};
