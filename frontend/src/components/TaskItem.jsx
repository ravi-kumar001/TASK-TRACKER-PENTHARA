/**
 * TaskItem Component
 * Renders an individual task with options to edit, delete, 
 * and toggle completion status.
 *
 * @component
 * @param {Object} props
 * @param {Object} props.task - Task data object
 * @param {function} props.onEdit - Edit handler
 * @param {function} props.onDelete - Delete handler
 * @param {function} props.onToggleComplete - Toggle completion handler
 * @returns {JSX.Element}
 */
export default function TaskItem({ task, onEdit, onDelete, onToggleComplete }) {

  /**
   * Handles checkbox toggle & passes new state to parent.
   */
  const handleToggle = (e) => {
    onToggleComplete(e.target.checked);
  };

  /**
   * Confirms the delete action before deleting task.
   */
  const handleDelete = () => {
    onDelete(task.id);
  };

  return (
    <div className="border rounded p-3 bg-white flex justify-between items-center shadow">

      {/* Left section: checkbox and task content */}
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={handleToggle}
          className="mt-1 cursor-pointer"
        />

        <div>
          {/* Task Title */}
          <div
            className={`font-semibold ${task.completed ? "line-through text-gray-500" : ""
              }`}
          >
            {task.title}
          </div>

          {/* Task Description */}
          {task.description && (
            <div className="text-sm text-gray-600">{task.description}</div>
          )}
        </div>
      </div>

      {/* Right section: action buttons */}
      <div className="flex gap-2">
        <button
          className="px-3 py-1 bg-yellow-500 cursor-pointer text-white rounded"
          onClick={onEdit}
        >
          Edit
        </button>

        <button
          className="px-3 py-1 bg-red-600 cursor-pointer text-white rounded"
          onClick={handleDelete}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
