# Task Manager SPA

A beautiful, modern single-page application (SPA) for managing tasks. Built with React and Vite, featuring a premium dark theme with smooth animations and glassmorphism effects.

## ✨ Features

- ✅ **Add, edit, complete, and delete tasks** - Full CRUD functionality
- 🎯 **Filter tasks** - View all, pending, or completed tasks
- 💾 **Local storage persistence** - Your tasks are saved automatically
- ✏️ **Form validation** - Task title is required
- 📱 **Responsive design** - Works beautifully on all devices
- 🎨 **Premium UI** - Modern dark theme with smooth animations
- 📊 **Task statistics** - Track your progress with real-time stats

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/task-manager.git
   cd task-manager
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application

Start the development server:

```bash
npm run dev
```

The application will open at `http://localhost:5173` (Vite's default port).

### Building for Production

To create a production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## 🏗️ Project Structure

```
task-manager/
├── src/
│   ├── components/
│   │   ├── TaskForm.jsx      # Form for adding/editing tasks
│   │   ├── TaskList.jsx      # List container with empty states
│   │   ├── TaskItem.jsx      # Individual task item
│   │   ├── Filter.jsx        # Filter tabs component
│   │   └── Stats.jsx         # Statistics display
│   ├── App.jsx               # Main app component
│   ├── main.jsx              # Entry point
│   └── index.css             # Global styles and design system
├── index.html                # HTML template
├── vite.config.js            # Vite configuration
└── package.json              # Project dependencies
```

## 🎨 Design Decisions

### Technology Stack

- **React** - Chosen for its component-based architecture and excellent developer experience with hooks
- **Vite** - Fast development server with hot module replacement (HMR) for instant feedback
- **Functional Components + Hooks** - Modern React patterns using `useState` and `useEffect`
- **CSS** - Custom CSS with design tokens for complete control over styling

### Architecture

- **Component-based design** - Each UI element is a reusable, self-contained component
- **Unidirectional data flow** - Props down, events up pattern for predictable state management
- **localStorage API** - Simple client-side persistence without backend complexity
- **Controlled components** - Form inputs managed by React state for validation

### UI/UX Design

- **Premium dark theme** - Reduces eye strain and looks modern
- **Glassmorphism effects** - Backdrop blur and transparency for depth
- **Smooth animations** - CSS transitions and keyframe animations for polish
- **Responsive layout** - Mobile-first approach with single-column design
- **Accessibility** - Semantic HTML, ARIA labels, and keyboard navigation support

## 📝 Known Limitations

- **No backend** - Data is stored locally in the browser and not synced across devices
- **No user authentication** - Anyone with access to the browser can view/modify tasks
- **Browser-specific storage** - Tasks are tied to the specific browser and won't transfer
- **No task prioritization** - Tasks are displayed in chronological order only
- **No due dates** - No calendar integration or deadline tracking
- **No categories/tags** - Tasks cannot be organized into projects or categories
- **Limited error handling** - Basic validation only; could be more robust

## 🔮 Future Improvements

With more time, I would add:

- **Backend integration** - REST API with database for multi-device sync
- **User authentication** - Login system with personal task lists
- **Task priorities** - High/medium/low priority levels with visual indicators
- **Due dates & reminders** - Calendar integration and notifications
- **Categories/Projects** - Organize tasks into groups
- **Search functionality** - Find tasks quickly by keyword
- **Drag-and-drop reordering** - Manual task ordering
- **Dark/light theme toggle** - User preference for color scheme
- **Export/import** - Backup tasks as JSON or CSV
- **Collaborative features** - Share tasks with team members
- **Rich text editor** - Formatted task descriptions
- **Subtasks** - Break down complex tasks into smaller steps


License

MIT License - feel free to use this project for learning or as a starting point for your own task manager!

Acknowledgments

- Design inspiration from modern productivity apps
- Inter font family from Google Fonts
- React and Vite communities for excellent documentation
