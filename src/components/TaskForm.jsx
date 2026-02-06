import { useState, useEffect } from 'react';

function TaskForm({ onSubmit, editingTask, onCancel }) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [error, setError] = useState('');

    // Populate form when editing
    useEffect(() => {
        if (editingTask) {
            setTitle(editingTask.title);
            setDescription(editingTask.description || '');
        } else {
            setTitle('');
            setDescription('');
        }
        setError('');
    }, [editingTask]);

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validation: title is required
        if (!title.trim()) {
            setError('Task title is required');
            return;
        }

        if (editingTask) {
            onSubmit(editingTask.id, { title: title.trim(), description: description.trim() });
        } else {
            onSubmit({ title: title.trim(), description: description.trim() });
        }

        // Reset form
        setTitle('');
        setDescription('');
        setError('');
    };

    const handleCancel = () => {
        setTitle('');
        setDescription('');
        setError('');
        onCancel();
    };

    return (
        <form className="task-form" onSubmit={handleSubmit}>
            <div className="form-group">
                <label htmlFor="task-title" className="form-label">
                    Task Title *
                </label>
                <input
                    id="task-title"
                    type="text"
                    className="form-input"
                    placeholder="Enter task title..."
                    value={title}
                    onChange={(e) => {
                        setTitle(e.target.value);
                        setError('');
                    }}
                    autoFocus
                />
                {error && (
                    <div className="form-error" role="alert">
                        <span>⚠️</span>
                        <span>{error}</span>
                    </div>
                )}
            </div>

            <div className="form-group">
                <label htmlFor="task-description" className="form-label">
                    Description (Optional)
                </label>
                <textarea
                    id="task-description"
                    className="form-textarea"
                    placeholder="Add more details about this task..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
            </div>

            <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                    {editingTask ? '✓ Update Task' : '+ Add Task'}
                </button>
                {editingTask && (
                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={handleCancel}
                    >
                        Cancel
                    </button>
                )}
            </div>
        </form>
    );
}

export default TaskForm;
