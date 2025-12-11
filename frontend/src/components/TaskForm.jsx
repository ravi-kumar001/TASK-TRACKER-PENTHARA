/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";

/**
 * TaskForm Component
 * Handles creation and updating of tasks.
 *
 * @component
 * @param {Object} props
 * @param {function} props.onCreate - Function to create a new task
 * @param {function} props.onUpdate - Function to update an existing task
 * @param {Object|null} props.editingTask - The task being edited
 * @param {function} props.onCancel - Cancel edit mode
 * @returns {JSX.Element}
 */
export default function TaskForm({
    onCreate,
    onUpdate,
    editingTask,
    onCancel,
}) {
    // Local form state stored in one object
    const [form, setForm] = useState({
        title: "",
        description: "",
    });

    /**
     * Load selected editing task into the form.
     * Clears form when editingTask becomes null.
     */
    useEffect(() => {
        if (editingTask) {
            setForm({
                title: editingTask.title || "",
                description: editingTask.description || "",
            });
        } else {
            setForm({ title: "", description: "" }); // Reset form for create mode
        }
    }, [editingTask]);

    /**
     * Handles form submission for create or update.
     */
    const handleSubmit = (e) => {
        e.preventDefault();

        if (!form.title.trim()) {
            return alert("Title is required");
        }

        // Making our payload
        const payload = {
            title: form.title,
            description: form.description,
        };

        if (editingTask) {
            onUpdate(editingTask.id, payload);
        } else {
            onCreate(payload);
            setForm({ title: "", description: "" }); // Clear form after creating a task
        }
    };

    return (
        <form className="border p-4 rounded-lg bg-white shadow" onSubmit={handleSubmit}>
            {/* Task Title Input */}
            <input
                className="w-full border p-2 rounded mb-2"
                placeholder="Task Title"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
            />

            {/* Task Description Input */}
            <textarea
                className="w-full h-28 border p-2 rounded mb-2"
                placeholder="Description (optional)"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
            />

            <div className="flex gap-2">
                {/* Submit Button */}
                <button type="submit" className="px-4 py-2 bg-blue-600 cursor-pointer text-white rounded">
                    {editingTask ? "Update Task" : "Add Task"}
                </button>

                {/* Cancel Edit Button */}
                {editingTask && (
                    <button
                        type="button"
                        className="px-4 py-2 bg-gray-300 rounded cursor-pointer"
                        onClick={onCancel}
                    >
                        Cancel
                    </button>
                )}
            </div>
        </form>
    );
}
