import { useState, useEffect } from "react";

export default function TaskForm({ onSubmit, initialData }) {

    const [task, setTask] = useState({
        title: "",
        description: "",
        dueDate: "",
        isCompleted: false,
    });

    useEffect(() => {
        if (initialData) {
            setTask({
                title: initialData.title || "",
                description: initialData.description || "",
                dueDate: initialData.dueDate || "",
                isCompleted: initialData.isCompleted || false,
            });
        } else {
            setTask({
                title: "",
                description: "",
                dueDate: "",
                isCompleted: false,
            });
        }
    }, [initialData]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setTask(prev => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(task);
    };

    return (
        <form
            className="task-form"
            onSubmit={handleSubmit}
        >

            <h3>
                {initialData ? "Edit Task" : "Add New Task"}
            </h3>

            <input
                name="title"
                value={task.title}
                onChange={handleChange}
                placeholder="Task title"
                required
                maxLength="100"
            />

            <textarea
                name="description"
                value={task.description}
                onChange={handleChange}
                placeholder="Task description"
            />

            <input
                name="dueDate"
                type="date"
                value={
                    task.dueDate
                        ? task.dueDate.substring(0, 10)
                        : ""
                }
                onChange={handleChange}
            />

            <label>
                <input
                    name="isCompleted"
                    type="checkbox"
                    checked={task.isCompleted}
                    onChange={handleChange}
                />

                Completed
            </label>

            <div className="form-buttons">

                <button type="submit">
                    {initialData
                        ? "Update Task"
                        : "Add Task"}
                </button>

            </div>

        </form>
    );
}