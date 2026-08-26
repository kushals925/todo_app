import { useEffect, useState, useContext } from "react";
import apiClient from "../api/apiClient";
import TaskForm from "../components/TaskForm";
import TasksTable from "../components/TasksTable";
import { AuthContext } from "../context/AuthContext";

export default function Dashboard() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editingTask, setEditingTask] = useState(null);
    const [error, setError] = useState("");

    const { logout } = useContext(AuthContext);

    const fetchTasks = async () => {
        try {
            setError("");

            const res = await apiClient.get("/tasks");

            setTasks(res.data);
        } catch (error) {
            console.error("Failed to fetch tasks", error);
            setError("Failed to load tasks. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const handleCreate = () => {
        setEditingTask(null);
        setShowForm(true);
    };

    const handleEdit = (task) => {
        setEditingTask(task);
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        try {
            setError("");

            await apiClient.delete(`/tasks/${id}`);

            setTasks(prevTasks =>
                prevTasks.filter(task => task._id !== id)
            );
        } catch (error) {
            console.error("Failed to delete task", error);
            setError("Failed to delete task. Please try again.");
        }
    };

    const handleToggleComplete = async (task) => {
        try {
            setError("");

            const updatedTask = {
                ...task,
                isCompleted: !task.isCompleted
            };

            const res = await apiClient.put(
                `/tasks/${task._id}`,
                updatedTask
            );

            setTasks(prevTasks =>
                prevTasks.map(item =>
                    item._id === task._id ? res.data : item
                )
            );
        } catch (error) {
            console.error("Failed to update task status", error);
            setError("Failed to update task status. Please try again.");
        }
    };

    const handleFormSubmit = async (taskData) => {
        try {
            setError("");

            if (editingTask) {
                const res = await apiClient.put(
                    `/tasks/${editingTask._id}`,
                    taskData
                );

                setTasks(prevTasks =>
                    prevTasks.map(task =>
                        task._id === editingTask._id
                            ? res.data
                            : task
                    )
                );
            } else {
                const res = await apiClient.post(
                    "/tasks",
                    taskData
                );

                setTasks(prevTasks => [
                    ...prevTasks,
                    res.data
                ]);
            }

            setShowForm(false);
            setEditingTask(null);

        } catch (error) {
            console.error("Failed to save task", error);

            setError(
                error.response?.data?.message ||
                "Failed to save task. Please try again."
            );
        }
    };

    if (loading) {
        return (
            <div className="loading">
                Loading tasks...
            </div>
        );
    }

    return (
        <div className="dashboard">

            <div className="dashboard-header">

                <h1>Collaborative To-Do List</h1>

                <div>
                    <button
                        className="create-button"
                        onClick={handleCreate}
                    >
                        + Create Task
                    </button>

                    <button
                        className="logout-button"
                        onClick={logout}
                    >
                        Logout
                    </button>
                </div>

            </div>

            {error && (
                <div className="error-message">
                    {error}
                </div>
            )}

            {showForm && (
                <TaskForm
                    initialData={editingTask}
                    onSubmit={handleFormSubmit}
                />
            )}

            <TasksTable
                tasks={tasks}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onToggleComplete={handleToggleComplete}
            />

        </div>
    );
}