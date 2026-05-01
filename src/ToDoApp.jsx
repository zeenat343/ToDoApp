import React, { useEffect, useState } from "react";

import TaskItem from "./TaskItem";

const FILTERS = {
  ALL: "All",
  ACTIVE: "Active",
  COMPLETED: "Completed",
};
const ToDoApp = () => {
  const [task, setTask] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || [],
  );
  const [editIndex, setEditIndex] = useState(null);
  const [editTask, setEditTask] = useState("");
   const [editDueDate, setEditDueDate] = useState("");
  const [filter, setFilter] = useState(FILTERS.ALL);
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (task.trim() === "") return;
    setTasks([
      ...tasks,
      { id: Date.now(), title: task.trim(), completed: false, dueDate: dueDate },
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
  const editingTask = (id) => {
    if (editIndex === id) {
      if (editTask.trim() === "") return;
      setTasks(
        tasks.map((t) => (t.id === id ? { ...t, title: editTask.trim(),dueDate: editDueDate } : t)),
      );

      setEditTask("");
      setEditIndex(null);
    } else {
      const taskToEdit = tasks.find((t) => t.id === id);
      setEditTask(taskToEdit.title);
      setEditDueDate(taskToEdit.dueDate);
      setEditIndex(id);
    }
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
  });

    const activeCount = tasks.filter((t) => !t.completed).length;
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
  return (
    <>
      <div className="min-h-screen bg-black text-white pt-3  gap-3 ">
        <div className="text-center">
          {/* {Logo} */}
          <div className="text-sky-600 text-3xl font-semibold ">ToDoApp</div>
          <div className="text-gray-500 text-sm pb-2">{today}</div>
        </div>
        <div className="bg-[#111] rounded-2xl p-8 max-w-150 m-auto flex flex-col gap-5 ">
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
              className="px-5 py-3 bg-[#222] rounded-lg outline-none w-full"
              type="text"
              placeholder="Enter Your Task..."
            />
             <div className="flex flex-col gap-1">
    <label className="text-xs text-gray-400">Due Date</label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="px-3 py-3 bg-[#222] rounded-lg outline-none"
              />
            </div>
           
            <button
              className="px-5 py-3 bg-sky-600 rounded-lg text-[#222]"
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
                className={`px-3 py-2 rounded-sm  cursor-pointer ${filter === FILTERS.ALL ? "bg-sky-400  text-[#222]" : "bg-[#222]"}`}
              >
                All
              </button>
              <button
                onClick={() => setFilter(FILTERS.ACTIVE)}
                className={`px-3 py-2 rounded-sm  cursor-pointer ${filter === FILTERS.ACTIVE ? "bg-sky-400 text-[#222]" : "bg-[#222]"}`}
              >
                Active
              </button>
              <button
                onClick={() => setFilter(FILTERS.COMPLETED)}
                className={`px-3 py-2 rounded-sm  cursor-pointer ${filter === FILTERS.COMPLETED ? "bg-sky-400  text-[#222]" : "bg-[#222]"}`}
              >
                Completed
              </button>
            </div>
            <span className="text-xl bg-[#222] px-3 py-2 rounded-sm">
              {activeCount} Left
            </span>
          </div>
          {/* {Tasks} */}
          <div className="flex flex-col gap-3 h-39 overflow-y-auto  ">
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
                  editIndex={editIndex}
                  editTask={editTask}
                    editDueDate={editDueDate}
                  onDelete={deleteTask}
                  onEdit={editingTask}
                  onToggle={toggleTask}
                  onEditChange={setEditTask}
                   onEditDueDateChange={setEditDueDate}

                />
              ))
            )}
          </div>
          <div className="flex gap-3">
            <button
              onClick={clearCompleted}
              className="px-3 py-2 rounded-lg bg-red-400 cursor-pointer"
            >
              Clear Completed
            </button>
            <button
              onClick={clearAll}
              className="px-3 py-2 rounded-lg bg-[#222] cursor-pointer"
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
