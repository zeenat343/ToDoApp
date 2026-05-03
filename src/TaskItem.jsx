import React, { useState } from "react";
import { CiEdit } from "react-icons/ci";
import { RiDeleteBin6Line } from "react-icons/ri";

const TaskItem = ({
  task,
  onDelete,
  onEdit,
  onToggle,
  isDark
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTask, setEditTask] = useState("");
  const [editDueDate, setEditDueDate] = useState("");
  return (
    <>
      <div className={`flex justify-between ${isDark ? "bg-[#222]" : "bg-gray-200"} py-3 px-4 rounded-lg gap-5`}>
        {isEditing ? (
          <div className="flex gap-2 w-full">
            <input
              autoFocus={true}
              value={editTask}
              onChange={(e) => setEditTask(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  if (editTask.trim() === "") return;
                  onEdit(task.id, editTask, editDueDate);
                  setIsEditing(false);
                }
              }}
              className="outline-none border-b-2 border-sky-400 w-full"
            />
            <input
              type="date"
              value={editDueDate}
              onChange={(e) => setEditDueDate(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  if (editTask.trim() === "") return;
                  onEdit(task.id, editTask, editDueDate);
                  setIsEditing(false);
                }
              }}
              className={`px-2 py-1 ${isDark ? "bg-[#222] " : "bg-gray-500 text-black-200"} rounded outline-none text-sm`}
            />
          </div>
        ) : (
          <div className="flex gap-2">
            <input
              className="accent-sky-400"
              type="checkbox"
              id={String(task.id)}
              checked={task.completed}
              onChange={() => onToggle(task.id)}
            />
            <label
              htmlFor={String(task.id)}
              className={`text-lg cursor-pointer ${task.completed && "line-through text-gray-500"}`}
            >
              {task.title}
            </label>
            {task.dueDate && (
              <span className={`text-xs ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                {new Date(task.dueDate + "T00:00:00").toLocaleDateString(
                  "en-US",
                  {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  },
                )}
              </span>
            )}
          </div>
        )}
        <div className="flex gap-1">
          <button
            onClick={() => onDelete(task.id)}
            className={`p-1.5 rounded-lg ${isDark ? "text-gray-400 hover:text-red-400 hover:bg-[#333]" :"text-gray-500 hover-text-red-300 hover:bg-[#333]"}
                    transition-colors`}
          >
            <RiDeleteBin6Line size={16} />
          </button>
          <button
            onClick={() => {
              if (isEditing) {
                if (editTask.trim() === "") return;
                onEdit(task.id, editTask, editDueDate);
                setIsEditing(false);
              } else {
                setEditTask(task.title);
                setEditDueDate(task.dueDate || "");
                setIsEditing(true);
              }
            }}
            className={`p-1.5 rounded-lg transition-colors ${isEditing ? "bg-green-400" : isDark ? "text-gray-400 hover:text-red-400 hover:bg-[#333]" :"text-gray-500 hover-text-red-300 hover:bg-[#333]"} `}
          >
            <CiEdit size={16} />
          </button>
        </div>
      </div>
    </>
  );
};

export default TaskItem;
