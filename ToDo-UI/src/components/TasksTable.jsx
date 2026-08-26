export default function TasksTable({
    tasks,
    onEdit,
    onDelete,
    onToggleComplete
}) {
    if (tasks.length === 0) {
        return (
            <div className="empty-state">
                <h3>No tasks yet</h3>
                <p>Create your first task to get started.</p>
            </div>
        );
    }

    return (
        <div className="tasks-container">

            <table className="tasks-table">

                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Description</th>
                        <th>Due Date</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {tasks.map((task) => (
                        <tr key={task._id}>

                            <td>
                                <strong>{task.title}</strong>
                            </td>

                            <td>
                                {task.description || "-"}
                            </td>

                            <td>
                                {task.dueDate
                                    ? new Date(
                                        task.dueDate
                                    ).toLocaleDateString()
                                    : "-"}
                            </td>

                            <td>
                                <span
                                    className={
                                        task.isCompleted
                                            ? "complete"
                                            : "incomplete"
                                    }
                                >
                                    {task.isCompleted
                                        ? "Completed"
                                        : "Pending"}
                                </span>
                            </td>

                            <td>
                                <button
                                    className="complete-button"
                                    onClick={() =>
                                        onToggleComplete(task)
                                    }
                                >
                                    {task.isCompleted
                                        ? "Mark Incomplete"
                                        : "Mark Complete"}
                                </button>

                                <button
                                    className="edit-button"
                                    onClick={() =>
                                        onEdit(task)
                                    }
                                >
                                    Edit
                                </button>

                                <button
                                    className="delete-button"
                                    onClick={() =>
                                        onDelete(task._id)
                                    }
                                >
                                    Delete
                                </button>
                            </td>

                        </tr>
                    ))}
                </tbody>

            </table>

        </div>
    );
}