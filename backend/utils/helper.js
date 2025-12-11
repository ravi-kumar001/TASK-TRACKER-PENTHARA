/**
 * @file helpers/fileHelper.js
 * @description Utility functions for reading/writing tasks from JSON file.
 */

const fs = require("fs");
const path = require("path");

// Path to JSON file where tasks are stored
const DATA_PATH = path.join(__dirname, "..", "data", "tasks.json");

/**
 * Reads tasks from JSON file
 * @returns {Array<Object>} List of tasks
 */
function readTasks() {
  try {
    const raw = fs.readFileSync(DATA_PATH, "utf8");
    return JSON.parse(raw || "[]");
  } catch (err) {
    return [];
  }
}

/**
 * Writes updated tasks array into JSON file
 * @param {Array<Object>} tasks
 */
function writeTasks(tasks) {
  fs.writeFileSync(DATA_PATH, JSON.stringify(tasks, null, 2), "utf8");
}

/**
 * Generates a unique ID using timestamp + random number
 * @returns {string} Unique Task ID
 */
function generateId() {
  return `${Date.now()}-${Math.floor(Math.random() * 10000)}`;
}

module.exports = { readTasks, writeTasks, generateId };
