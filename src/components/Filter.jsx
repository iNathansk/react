function Filter({ currentFilter, onFilterChange, tasks }) {
    const filters = [
        { id: 'all', label: 'All Tasks' },
        { id: 'pending', label: 'Pending' },
        { id: 'completed', label: 'Completed' },
    ];

    const getCounts = () => {
        return {
            all: tasks.length,
            pending: tasks.filter(t => !t.completed).length,
            completed: tasks.filter(t => t.completed).length,
        };
    };

    const counts = getCounts();

    return (
        <div className="filter-tabs" role="tablist" aria-label="Task filters">
            {filters.map(filter => (
                <button
                    key={filter.id}
                    className={`filter-tab ${currentFilter === filter.id ? 'active' : ''}`}
                    onClick={() => onFilterChange(filter.id)}
                    role="tab"
                    aria-selected={currentFilter === filter.id}
                    aria-controls="task-list"
                >
                    {filter.label}
                    <span className="filter-count">{counts[filter.id]}</span>
                </button>
            ))}
        </div>
    );
}

export default Filter;
