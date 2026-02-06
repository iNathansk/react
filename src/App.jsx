import { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import Filter from './components/Filter';
import Stats from './components/Stats';

const STORAGE_KEY = 'taskManagerTasks';

function App() {
    const [tasks, setTasks] = useState([]);
    const [filter, setFilter] = useState('all');
    const [editingTask, setEditingTask] = useState(null);

    // Load tasks from localStorage on mount
    useEffect(() => {
        const storedTasks = localStorage.getItem(STORAGE_KEY);
        if (storedTasks) {
            try {
                setTasks(JSON.parse(storedTasks));
            } catch (error) {
                console.error('Error loading tasks:', error);
            }
        }
    }, []);

    // Save tasks to localStorage whenever they change
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    }, [tasks]);

    const addTask = (task) => {
        const newTask = {
            id: Date.now().toString(),
            ...task,
            completed: false,
            createdAt: new Date().toISOString(),
        };
        setTasks([newTask, ...tasks]);
    };

    const updateTask = (id, updatedTask) => {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, ...updatedTask } : task
        ));
        setEditingTask(null);
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter(task => task.id !== id));
    };

    const toggleComplete = (id) => {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        ));
    };

    const startEdit = (task) => {
        setEditingTask(task);
    };

    const cancelEdit = () => {
        setEditingTask(null);
    };

    // Filter tasks based on current filter
    const filteredTasks = tasks.filter(task => {
        if (filter === 'pending') return !task.completed;
        if (filter === 'completed') return task.completed;
        return true;
    });

    return (
        <div className="app">
            <header className="app-header">
                <h1 className="app-title">Task Manager</h1>
            </header>

            <TaskForm
                onSubmit={editingTask ? updateTask : addTask}
                editingTask={editingTask}
                onCancel={cancelEdit}
            />

            <Filter
                currentFilter={filter}
                onFilterChange={setFilter}
                tasks={tasks}
            />

            <TaskList
                tasks={filteredTasks}
                onToggleComplete={toggleComplete}
                onEdit={startEdit}
                onDelete={deleteTask}
                filter={filter}
            />

            <Stats tasks={tasks} />
        </div>
    );
}

export default App;
