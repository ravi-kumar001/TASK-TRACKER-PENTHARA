// Base URL for backend API
const BASE = "http://localhost:4000/api/tasks";

/**
 * Handles the response from fetch requests
 * @param {Response} res - The fetch response object
 * @returns {Promise<Object>} - The parsed JSON data
 * @throws {Error} - Throws an error if response is not ok
 */
async function handleRes(res) {
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export default {
  /**
   * Fetch tasks from backend, optionally filtered by status
   * @param {string} status - "all", "completed", or "pending"
   * @returns {Promise<Array>} - Array of task objects
   */
  getTasks: async (status = "all") => {
    const params = status !== "all" ? `?status=${status}` : "";
    const res = await fetch(`${BASE}${params}`);
    return handleRes(res);
  },

  /**
   * Create a new task
   * @param {Object} payload - Task data { title, description, completed }
   * @returns {Promise<Object>} - Created task object
   */
  createTask: async (payload) => {
    const res = await fetch(BASE, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return handleRes(res);
  },

  /**
   * Update an existing task
   * @param {string} id - Task ID
   * @param {Object} payload - Updated task data { title, description, completed }
   * @returns {Promise<Object>} - Updated task object
   */
  updateTask: async (id, payload) => {
    const res = await fetch(`${BASE}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return handleRes(res);
  },

  /**
   * Toggle task completion status
   * @param {string} id - Task ID
   * @param {Object} statusObj - Object containing completed status { completed: true/false }
   * @returns {Promise<Object>} - Updated task object
   */
  toggleComplete: async (id, { completed }) => {
    const res = await fetch(`${BASE}/${id}/complete`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed }),
    });
    return handleRes(res);
  },

  /**
   * Delete a task
   * @param {string} id - Task ID
   * @returns {Promise<Object>} - Deleted task confirmation
   */
  deleteTask: async (id) => {
    const res = await fetch(`${BASE}/${id}`, { method: "DELETE" });
    return handleRes(res);
  },
};
