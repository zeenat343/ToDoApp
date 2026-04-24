import React, { useEffect, useState } from "react";
import { CiEdit } from "react-icons/ci";
import { RiDeleteBin6Line } from "react-icons/ri";

const ToDoApp = () => {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || [],
  );
  const [editIndex, setEditIndex] = useState(null);
  const [editTask, setEditTask] = useState("");
  const [filter, setFilter] = useState("All");
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (task.trim() === "") return;
    setTasks([...tasks, { task: task.trim(), completed: false }]);
    setTask("");
  };
  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };
  const clearAll = () => {
    setTasks([]);
  };
  const clearCompleted = () => {
    setTasks(tasks.filter((ele, i) => ele.completed !== true));
  };
  const editingTask = (index) => {
    if (editIndex === index) {
      setTasks(
        tasks.map((t, i) => (i === editIndex ? { ...t, task: editTask } : t)),
      );

      setEditTask("");
      setEditIndex(null);
    } else {
      setEditTask(tasks[index].task);
      setEditIndex(index);
    }
  };
  const toggleTask = (index) => {
    setTasks(
      tasks.map((ele, i) =>
        i === index ? { task: ele.task, completed: !ele.completed } : ele,
      ),
    );
  };
  const filterTasks = tasks.filter((ele) => {
    if (filter === "All") return ele;
    if (filter === "Active") return ele.completed === false;
    if (filter === "Completed") return ele.completed === true;
  });
  const totalCount = tasks.length;
  const activeCount = tasks.filter((task) => !task.completed).length;
  const completeCount = tasks.filter((task) => task.completed).length;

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
          <div className="text-sky-600 text-3xl font-semibold ">
            ToDoApp
          </div>
          <div className="text-gray-500 text-sm">{today}</div>
        </div>
        <div className="bg-[#111] rounded-2xl p-8 max-w-150 m-auto flex flex-col gap-5 ">
          {/* {Input and Button} */}
          <div className="flex gap-2">
            <input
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
              <span
                onClick={() => setFilter("All")}
                className={`px-3 py-2 rounded-sm  cursor-pointer ${filter === "All" ? "bg-sky-400  text-[#222]" : "bg-[#222]"}`}
              >
                All
              </span>
              <span
                onClick={() => setFilter("Active")}
                className={`px-3 py-2 rounded-sm  cursor-pointer ${filter === "Active" ? "bg-sky-400 text-[#222]" : "bg-[#222]"}`}
              >
                Active
              </span>
              <span
                onClick={() => setFilter("Completed")}
                className={`px-3 py-2 rounded-sm  cursor-pointer ${filter === "Completed" ? "bg-sky-400  text-[#222]" : "bg-[#222]"}`}
              >
                Completed
              </span>
            </div>
            <span className="text-xl bg-[#222] px-3 py-2 rounded-sm">
              {filterTasks.length} Tasks
            </span>
          </div>
          {/* {Tasks} */}
          <div className="flex flex-col gap-3 h-39 overflow-y-auto overflow-hidden ">
            {filterTasks.length === 0 ? (
              <div className="text-center text-gray-500 py-8">
                No tasks yet. Add one above!
              </div>
            ) : (
              filterTasks.map((ele, index) => (
                <div
                  className="flex justify-between bg-[#222] py-3 px-4 rounded-lg gap-5"
                  key={index}
                >
                  {editIndex === index ? (
                    <input
                      autoFocus={true}
                      value={editTask}
                      onChange={(e) => setEditTask(e.target.value)}
                      onKeyDown={(e) => {
                        e.key === "Enter" && editingTask(index);
                      }}
                      className="outline-none border-b-2 border-sky-400 w-full"
                    />
                  ) : (
                    <div className="flex gap-2">
                      <input
                        className="accent-sky-400"
                        type="checkbox"
                        checked={ele.completed}
                        onChange={() => toggleTask(index)}
                      />
                      <label
                        htmlFor={index}
                        className={`text-lg cursor-pointer ${ele.completed && "line-through"}`}
                      >
                        {ele.task}
                      </label>
                    </div>
                  )}
                  <div className="flex gap-1">
                    <button
                      onClick={() => deleteTask(index)}
                      className="p-1.5 rounded-lg text-gray-400 hover:text-red-400 hover:bg-[#333]
                    transition-colors"
                    >
                      <RiDeleteBin6Line size={16} />
                    </button>
                    <button
                      onClick={() => editingTask(index)}
                      className={`p-1.5 rounded-lg transition-colors ${editIndex === index ? "bg-green-400" : "text-gray-400 hover:text-yellow-400 hover:bg-[#333]"} `}
                    >
                      <CiEdit size={16} />
                    </button>
                  </div>
                </div>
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
