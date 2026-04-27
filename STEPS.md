# Project Development Steps

A record of every major step taken to build and improve this Todo app.

---

## Step 1 — Project Setup

- Initialized a new React project using **Vite**
- Installed **Tailwind CSS v4** via the `@tailwindcss/vite` plugin
- Configured `vite.config.js` to include the Tailwind and React plugins
- Added `@import "tailwindcss"` in `index.css`

```bash
npm create vite@latest todo-app -- --template react
cd todo-app
npm install
npm install tailwindcss @tailwindcss/vite
```

---

## Step 2 — Installed Dependencies

| Package | Purpose |
|---|---|
| `react-icons` | Edit and delete icons in task list |
| `tailwindcss` | Utility-first CSS styling |

```bash
npm install react-icons
```

---

## Step 3 — Built Core Features

### Add Task
- Created a controlled input with `useState`
- Added an **Add** button and **Enter key** support
- Validated that empty or whitespace-only input is rejected

```jsx
const addTask = () => {
  if (task.trim() === "") return;
  setTasks([...tasks, { task: task.trim(), completed: false }]);
  setTask("");
};
```

### Delete Task
- Each task has a delete button (`RiDeleteBin6Line` icon)
- Removes the task at the given index using `.filter()`

```jsx
const deleteTask = (index) => {
  setTasks(tasks.filter((_, i) => i !== index));
};
```

### Edit Task
- Toggle between view mode and edit mode per task
- Edit input auto-focuses when activated
- Saves on button click or **Enter key**
- Used immutable update (`.map()`) instead of direct mutation

```jsx
const editingTask = (index) => {
  if (editIndex === index) {
    setTasks(tasks.map((t, i) => (i === editIndex ? { ...t, task: editTask } : t)));
    setEditIndex(null);
  } else {
    setEditTask(tasks[index].task);
    setEditIndex(index);
  }
};
```

### Mark Complete / Incomplete
- Each task has a checkbox
- Toggles the `completed` boolean using `.map()`
- Completed tasks show with a **strikethrough** style

```jsx
const toggleTask = (index) => {
  setTasks(tasks.map((ele, i) =>
    i === index ? { ...ele, completed: !ele.completed } : ele
  ));
};
```

---

## Step 4 — Task Filtering

Added three filter tabs: **All**, **Active**, **Completed**

```jsx
const filterTasks = tasks.filter((ele) => {
  if (filter === "All") return ele;
  if (filter === "Active") return ele.completed === false;
  if (filter === "Completed") return ele.completed === true;
});
```

Active filter tab is highlighted with a sky-blue background.

---

## Step 5 — localStorage Persistence

Tasks are saved to `localStorage` every time the `tasks` state changes, and loaded on first render.

```jsx
// Load on startup
const [tasks, setTasks] = useState(
  JSON.parse(localStorage.getItem("tasks")) || []
);

// Save on every change
useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);
```

---

## Step 6 — UI & Styling

- Applied a **dark theme** using Tailwind (`bg-black`, `bg-[#111]`, `bg-[#222]`)
- Used **sky-blue** (`sky-600`, `sky-400`) as the primary accent color
- Added hover effects on icon buttons (`hover:text-red-400`, `hover:text-yellow-400`)
- Displayed today's date below the app title

```jsx
const today = new Date().toLocaleDateString("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric",
});
```

---

## Step 7 — Clear Buttons

Added two bulk-action buttons at the bottom:

- **Clear Completed** — removes all tasks where `completed === true`
- **Clear All** — empties the entire task list

```jsx
const clearCompleted = () => {
  setTasks(tasks.filter((ele) => ele.completed !== true));
};

const clearAll = () => {
  setTasks([]);
};
```

---

## Step 8 — Code Quality Fixes

Fixed several bugs and code smells identified during review:

| Issue | Fix |
|---|---|
| Direct state mutation in `editingTask` | Replaced with immutable `.map()` update |
| Loose equality `!=` in `clearCompleted` | Changed to strict `!==` |
| Loose equality `==` in `toggleTask` | Changed to strict `===` |
| No empty-input validation on `addTask` | Added `.trim() === ""` guard |
| `editIndex` initialized as `""` | Changed to `null` for correct type |

---

## Step 9 — Removed Unused Dependency

`lucide-react` was installed but never used in the codebase.

```bash
npm uninstall lucide-react
```

---

## Step 10 — Added README

Created `README.md` with:
- Project description
- Feature list
- Tech stack with links
- Installation and setup instructions
- Available npm scripts
- Project folder structure

---

## Step 11 — Pushed to GitHub

Initialized git, connected remote, and pushed all changes.

```bash
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/zeenat343/ToDoApp.git
git push origin main
```
