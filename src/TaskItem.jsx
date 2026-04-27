import React from "react";
import { CiEdit } from "react-icons/ci";
import { RiDeleteBin6Line } from "react-icons/ri";

const TaskItem = ({
  task,
  editIndex,
  editTask,
  onDelete,
  onEdit,
  onToggle,
  onEditChange,
}) => {
  return (
    <>
      <div className="flex justify-between bg-[#222] py-3 px-4 rounded-lg gap-5">
        {editIndex === task.id ? (
          <input
            autoFocus={true}
            value={editTask}
            onChange={(e) => onEditChange(e.target.value)}
            onKeyDown={(e) => {
              e.key === "Enter" && onEdit(task.id);
            }}
            className="outline-none border-b-2 border-sky-400 w-full"
          />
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
              className={`text-lg cursor-pointer ${task.completed && "line-through"}`}
            >
              {task.task}
            </label>
            {task.dueDate  && (
              <span className="text-xs text-gray-400">
              {new Date(task.dueDate).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric"
  })}</span>
            )}
          </div>
        )}
        <div className="flex gap-1">
          <button
            onClick={() => onDelete(task.id)}
            className="p-1.5 rounded-lg text-gray-400 hover:text-red-400 hover:bg-[#333]
                    transition-colors"
          >
            <RiDeleteBin6Line size={16} />
          </button>
          <button
            onClick={() => onEdit(task.id)}
            className={`p-1.5 rounded-lg transition-colors ${editIndex === task.id ? "bg-green-400" : "text-gray-400 hover:text-yellow-400 hover:bg-[#333]"} `}
          >
            <CiEdit size={16} />
          </button>
        </div>
      </div>
    </>
  );
};

export default TaskItem;
