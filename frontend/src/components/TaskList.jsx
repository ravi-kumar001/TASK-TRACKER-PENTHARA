import TaskItem from "./TaskItem";

/**
 * TaskList Component
 * @param {Object} props
 * @param {Array} props.tasks
 * @param {Function} props.onEdit
 * @param {Function} props.onDelete
 * @param {Function} props.onToggleComplete
 */
export default function TaskList({ tasks, onEdit, onDelete, onToggleComplete }) {
  if (tasks.length === 0) {
    return <p className="mt-4 text-gray-500 text-center">No tasks yet.</p>;
  }

  const handleEdit = (task) => onEdit(task);
  const handleDelete = (id) => onDelete(id);
  const handleToggle = (id, checked) => onToggleComplete(id, checked);

  return (
    <div className="mt-4 space-y-3">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onEdit={() => handleEdit(task)}
          onDelete={() => handleDelete(task.id)}
          onToggleComplete={(checked) => handleToggle(task.id, checked)}
        />
      ))}
    </div>
  );
}
