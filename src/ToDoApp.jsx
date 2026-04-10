import React, { useEffect, useState } from "react";

const ToDoApp = () => {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState(JSON.parse(localStorage.getItem('tasks')) || []);
  const [editIndex, setEditIndex] = useState("");
  const [editTask, setEditTask] = useState("");
  const [filter, setFilter] = useState("All");
  useEffect(()=>{
localStorage.setItem('tasks', JSON.stringify(tasks))
  },[tasks])




  const addTask = () => {
    setTasks([...tasks, { task: task, completed: false }]);
    setTask("");
  };
  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };
  const clearAll = () => {
    setTasks([]);
  };
  const clearCompleted = () => {
    setTasks(tasks.filter((ele, i) => ele.completed != true));
  };
  const editingTask = (index) => {
    if (editIndex === index) {
      tasks[editIndex].task = editTask;
      setEditTask("");
      setEditIndex("");
    } else {
      setEditTask(tasks[index].task);
      setEditIndex(index);
    }
  };
  const toggleTask = (index) => {
    setTasks(
      tasks.map((ele, i) =>
        i == index ? { task: ele.task, completed: !ele.completed } : ele,
      ),
    );
  };
  const filterTasks =tasks.filter((ele)=>{
    if(filter === 'All') return ele;
    if(filter === 'Active') return ele.completed === false;
    if(filter === 'Completed') return ele.completed === true;
  });

  return (
    <>
      <div className="h-full-screen bg-black text-white pt-3 ">
        <div className="bg-[#111] rounded-2xl p-8 max-w-150 m-auto flex flex-col gap-5 ">
          {/* {Logo} */}
          <div className="text-sky-600 text-3xl font-semibold text-center">
            ToDoApp
          </div>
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
              {tasks.length} Task
            </span>
          </div>
          {/* {Tasks} */}
          <div className="flex flex-col gap-3 h-39 overflow-y-auto overflow-hidden ">
            {filterTasks.map((ele, index) => (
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
                      for={index}
                      className={`text-lg cursor-pointer ${ele.completed && "line-through"}`}
                    >
                      {ele.task}
                    </label>
                  </div>
                )}
                <div className="flex gap-1">
                  <span
                    onClick={() => deleteTask(index)}
                    className="w-5 h-5 bg-red-400 rounded-full"
                  ></span>
                  <span
                    onClick={() => editingTask(index)}
                    className={`w-5 h-5 rounded-full ${editIndex === index ? "bg-green-400" : "bg-yellow-400"} `}
                  ></span>
                </div>
              </div>
            ))}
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
