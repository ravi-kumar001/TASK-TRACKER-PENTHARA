import { useEffect, useState } from "react";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import taskService from "../services/taskService";
import DeleteModal from "../components/DeleteModal";
import toast from "react-hot-toast";

/**
 * HomePage component
 * Coordinates the task form, task list, and filters
 * Handles CRUD operations and task completion toggle
 */
export default function HomePage() {
  const [tasks, setTasks] = useState([]); // All tasks
  const [filter, setFilter] = useState("all"); // Current filter: all, pending, completed
  const [editingTask, setEditingTask] = useState(null); // Task being edited
  const [loading, setLoading] = useState(false); // Loading state
  const [deleteTaskId, setDeleteTaskId] = useState(null); // For delete modal

  /**
   * Load tasks from backend based on current filter
   */
  async function load() {
    setLoading(true);
    try {
      const data = await taskService.getTasks(filter);
      setTasks(data);
    } catch (error) {
      console.error("Error loading tasks:", error);
    } finally {
      setLoading(false);
    }
  }

  // Reload tasks whenever filter changes
  useEffect(() => {
    load();
  }, [filter]);

  /**
   * Create a new task and add to state
   * @param {Object} taskData - New task data
   */
  const handleCreate = async (taskData) => {
    try {
      const created = await taskService.createTask(taskData);
      setTasks((prev) => [created, ...prev]);
      toast.success("Task created!");
    } catch (error) {
      console.error("Error creating task:", error);
      toast.error("Failed to create task");
    }
  };

  /**
   * Update an existing task
   * @param {string} id - Task ID
   * @param {Object} updatedData - Updated task data
   */
  const handleUpdate = async (id, updatedData) => {
    try {
      const updated = await taskService.updateTask(id, updatedData);
      setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
      setEditingTask(null);
      toast.success("Task updated!");
    } catch (error) {
      console.error("Error updating task:", error);
      toast.error("Failed to update task");
    }
  };

  /**
   * Toggle task completion status
   * @param {string} id - Task ID
   * @param {boolean} value - New completed status
   */
  const handleToggleComplete = async (id, value) => {
    try {
      const updated = await taskService.toggleComplete(id, { completed: value });
      setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
      toast.success(value ? "Marked as completed" : "Marked as pending");
    } catch (error) {
      console.error("Error toggling completion:", error);
      toast.error("Failed to update status");
    }
  };

  /**
   * Open delete confirmation modal
   * @param {string} taskId
   */
  const openDeleteModal = (taskId) => setDeleteTaskId(taskId);

  /**
   * Confirm delete
   * Called when user clicks "Delete" in modal
   */
  const confirmDelete = async () => {
    try {
      await taskService.deleteTask(deleteTaskId);
      setTasks((prev) => prev.filter((t) => t.id !== deleteTaskId));
      toast.success("Task deleted!");
    } catch (error) {
      console.error("Error deleting task:", error);
      toast.error("Failed to delete task");
    } finally {
      setDeleteTaskId(null);
    }
  };

  return (
    <div>
      {/* Task form for create/update */}
      <TaskForm
        onCreate={handleCreate}
        onUpdate={handleUpdate}
        editingTask={editingTask}
        onCancel={() => setEditingTask(null)}
      />

      {/* Filters */}
      <div className="flex justify-between items-center mt-4">
        <div className="flex gap-2">
          {["all", "completed", "pending"].map((f) => (
            <button
              key={f}
              className={`px-3 py-1 rounded cursor-pointer ${filter === f ? "bg-blue-600 text-white" : "bg-gray-200"
                }`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        <p>{loading ? "Loading..." : `${tasks.length} tasks`}</p>
      </div>

      {/* Task list */}
      <TaskList
        tasks={tasks}
        onEdit={(t) => setEditingTask(t)}
        onDelete={openDeleteModal}
        onToggleComplete={handleToggleComplete}
      />

      {/* DELETE MODAL */}
      <DeleteModal
        open={deleteTaskId !== null}
        title="Delete Task?"
        message="Are you sure? This cannot be undone."
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTaskId(null)}
      />
    </div>
  );
}
