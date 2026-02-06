function TaskItem({ task, onToggleComplete, onEdit, onDelete, index }) {
    const handleDelete = () => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            onDelete(task.id);
        }
    };

    return (
        <div
            className={`task-item ${task.completed ? 'completed' : ''}`}
            role="listitem"
            style={{ animationDelay: `${index * 0.05}s` }}
        >
            <div className="task-content">
                <div className="task-checkbox-wrapper">
                    <input
                        type="checkbox"
                        className="task-checkbox"
                        checked={task.completed}
                        onChange={() => onToggleComplete(task.id)}
                        id={`task-${task.id}`}
                        aria-label={`Mark "${task.title}" as ${task.completed ? 'incomplete' : 'complete'}`}
                    />
                </div>

                <div className="task-details">
                    <h3 className="task-title">{task.title}</h3>
                    {task.description && (
                        <p className="task-description">{task.description}</p>
                    )}
                </div>

                <div className="task-actions">
                    <button
                        className="btn btn-icon btn-edit"
                        onClick={() => onEdit(task)}
                        aria-label={`Edit task "${task.title}"`}
                        title="Edit task"
                    >
                        ✏️
                    </button>
                    <button
                        className="btn btn-icon btn-delete"
                        onClick={handleDelete}
                        aria-label={`Delete task "${task.title}"`}
                        title="Delete task"
                    >
                        🗑️
                    </button>
                </div>
            </div>
        </div>
    );
}

export default TaskItem;
