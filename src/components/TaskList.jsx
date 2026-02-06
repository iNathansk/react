import TaskItem from './TaskItem';

function TaskList({ tasks, onToggleComplete, onEdit, onDelete, filter }) {
    if (tasks.length === 0) {
        return (
            <div className="empty-state">
                <div className="empty-icon">
                    {filter === 'completed' ? '🎉' : filter === 'pending' ? '📝' : '✨'}
                </div>
                <h2 className="empty-title">
                    {filter === 'completed'
                        ? 'No completed tasks yet'
                        : filter === 'pending'
                            ? 'No pending tasks'
                            : 'No tasks yet'}
                </h2>
                <p className="empty-message">
                    {filter === 'completed'
                        ? 'Complete some tasks to see them here'
                        : filter === 'pending'
                            ? 'All tasks are completed! Great job!'
                            : 'Add your first task to get started'}
                </p>
            </div>
        );
    }

    return (
        <div className="task-list" id="task-list" role="list">
            {tasks.map((task, index) => (
                <TaskItem
                    key={task.id}
                    task={task}
                    onToggleComplete={onToggleComplete}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    index={index}
                />
            ))}
        </div>
    );
}

export default TaskList;
