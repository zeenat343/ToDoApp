import { useEffect, useState } from "react";

import TaskItem from "./TaskItem";
import useDarkMode from "./useDarkMode";
import { MdDarkMode, MdLightMode } from "react-icons/md";

const FILTERS = {
  ALL: "All",
  ACTIVE: "Active",
  COMPLETED: "Completed",
};
const ToDoApp = () => {
  const [isDark, setIsDark] = useDarkMode();
  const [task, setTask] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || [],
  );

  const [filter, setFilter] = useState(FILTERS.ALL);
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);
  const addTask = () => {
    if (task.trim() === "") return;
    setTasks([
      ...tasks,
      {
        id: Date.now(),
        title: task.trim(),
        completed: false,
        dueDate: dueDate,
      },
    ]);
    setTask("");
    setDueDate("");
  };
  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };
  const clearAll = () => {
    if (window.confirm("Are you sure you want to delete all tasks?")) {
      setTasks([]);
    }
  };
  const clearCompleted = () => {
    setTasks(tasks.filter((t) => !t.completed));
  };
  const editingTask = (id, newTitle, newDate) => {
    if (newTitle.trim() === "") return;

    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, title: newTitle.trim(), dueDate: newDate } : t,
      ),
    );
  };
  const toggleTask = (id) => {
    setTasks(
      tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  };
  const filteredTasks = tasks.filter((t) => {
    if (filter === FILTERS.ALL) return true;
    if (filter === FILTERS.ACTIVE) return t.completed === false;
    if (filter === FILTERS.COMPLETED) return t.completed === true;
    return false;
  });

  const activeCount = tasks.filter((t) => !t.completed).length;
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <>
      <div
        className={`min-h-screen  ${isDark ? "bg-black text-white" : "bg-white text-black"} pt-3  gap-3 `}
      >
        <div className="flex justify-center items-center flex-col gap-3">
          <div
            className={`${isDark ? "text-olive-400" : "text-olive-400"} text-3xl font-semibold `}
          >
            ToDoApp
          </div>
          <button onClick={() => setIsDark(!isDark)}>
            {isDark ? <MdLightMode size={24} /> : <MdDarkMode size={24} />}
          </button>
          <div className="text-gray-500 text-sm pb-2">{today}</div>
        </div>
        <div
          className={`${isDark ? "bg-[#111]" : "bg-gray-100"} rounded-2xl p-8  w-full max-w-150 m-auto flex flex-col  gap-5 `}
        >
          {/* {Input and Button} */}
          <div className="flex gap-2">
            <input
              maxLength={100}
              value={task}
              onChange={(e) => {
                setTask(e.target.value);
              }}
              onKeyDown={(e) => {
                e.key === "Enter" && addTask();
              }}
              className={`px-5 py-3 ${isDark ? "bg-[#222]" : "bg-gray-200"} rounded-lg outline-none w-full`}
              type="text"
              placeholder="Enter Your Task..."
            />
            <div className="flex flex-col gap-1">
              <label className={`text-xs ${isDark ? " text-gray-500" : "text-gray-600"}`}>Due Date</label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className={`px-3 py-3 ${isDark ? "bg-[#222]" : "bg-gray-200"} rounded-lg outline-none`}
              />
            </div>

            <button
              className={`px-5 py-3 ${isDark ? "bg-[#222] text-white" : "bg-gray-200 text-black"} rounded-lg `}
              onClick={addTask}
            >
              Add
            </button>
          </div>
          {/* {Filter Section} */}
          <div className="flex justify-between items-center">
            <div className="flex gap-2">
              <button
                onClick={() => setFilter(FILTERS.ALL)}
                className={`px-3 py-2 rounded-sm  cursor-pointer ${filter === FILTERS.ALL ? "bg-olive-400 text-[#222]" : isDark ? "bg-[#222]" : "bg-gray-200"}`}
              >
                All
              </button>
              <button
                onClick={() => setFilter(FILTERS.ACTIVE)}
                className={`px-3 py-2 rounded-sm  cursor-pointer ${filter === FILTERS.ACTIVE ? "bg-olive-400 text-[#222]" : isDark ? "bg-[#222]" : "bg-gray-200"}`}
              >
                Active
              </button>
              <button
                onClick={() => setFilter(FILTERS.COMPLETED)}
                className={`px-3 py-2 rounded-sm  cursor-pointer ${filter === FILTERS.COMPLETED ? "bg-olive-400  text-[#222]" : isDark ? "bg-[#222]" : "bg-gray-200"}`}
              >
                Completed
              </button>
            </div>
            <span
              className={`text-xl ${isDark ? "bg-[#222]" : "bg-gray-200"} px-3 py-2 rounded-sm`}
            >
              {activeCount} {activeCount === 1 ? "Task Left" : "Tasks Left"}
            </span>
          </div>
          {/* {Tasks} */}
          <div className="flex flex-col gap-3 max-h-96 overflow-y-auto  ">
            {filteredTasks.length === 0 ? (
              <div className="text-center text-gray-500 py-8">
                {filter === FILTERS.ALL
                  ? "No tasks yet. Add one above!"
                  : filter === FILTERS.ACTIVE
                    ? "No active tasks!"
                    : "No completed tasks!"}
              </div>
            ) : (
              filteredTasks.map((t) => (
                <TaskItem
                  key={t.id}
                  task={t}
                  onDelete={deleteTask}
                  onEdit={editingTask}
                  onToggle={toggleTask}
                  isDark={isDark}
                />
              ))
            )}
          </div>
          <div className="flex gap-3">
            <button
              onClick={clearCompleted}
              className={`px-3 py-2 rounded-lg ${isDark ? "bg-red-400" : "bg-red-300"} cursor-pointer`}
            >
              Clear Completed
            </button>
            <button
              onClick={clearAll}
              className={`px-3 py-2 rounded-lg ${isDark ? "bg-[#222]" : "bg-gray-300"} cursor-pointer`}
            >
              Clear All
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ToDoApp;
