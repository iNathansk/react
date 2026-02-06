function Stats({ tasks }) {
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.completed).length;
    const pendingTasks = tasks.filter(t => !t.completed).length;
    const completionRate = totalTasks > 0
        ? Math.round((completedTasks / totalTasks) * 100)
        : 0;

    if (totalTasks === 0) {
        return null;
    }

    return (
        <div className="stats-section">
            <div className="stats-grid">
                <div className="stat-item">
                    <div className="stat-value">{totalTasks}</div>
                    <div className="stat-label">Total Tasks</div>
                </div>
                <div className="stat-item">
                    <div className="stat-value">{completedTasks}</div>
                    <div className="stat-label">Completed</div>
                </div>
                <div className="stat-item">
                    <div className="stat-value">{completionRate}%</div>
                    <div className="stat-label">Progress</div>
                </div>
            </div>
        </div>
    );
}

export default Stats;
