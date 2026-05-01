import React from "react";
import { CiEdit } from "react-icons/ci";
import { RiDeleteBin6Line } from "react-icons/ri";

const TaskItem = ({
  task,
  editIndex,
  editTask,
  editDueDate,
  onDelete,
  onEdit,
  onToggle,
  onEditChange,
    onEditDueDateChange,
}) => {
  return (
    <>
      <div className="flex justify-between bg-[#222] py-3 px-4 rounded-lg gap-5">
        {editIndex === task.id ? (
           <div className="flex gap-2 w-full">
          <input
            autoFocus={true}
            value={editTask}
            onChange={(e) => onEditChange(e.target.value)}
            onKeyDown={(e) => {
              e.key === "Enter" && onEdit(task.id);
            }}
            
            className="outline-none border-b-2 border-sky-400 w-full"
          />
          <input
    type="date"
    value={editDueDate}
    onChange={(e) => onEditDueDateChange(e.target.value)}
        onKeyDown={(e) => {
      e.key === "Enter" && onEdit(task.id);
    }}
    className="px-2 py-1 bg-[#333] rounded outline-none text-sm"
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
            {task.dueDate  && (
              <span className="text-xs text-gray-400">
              {new Date(task.dueDate + "T00:00:00").toLocaleDateString("en-US", {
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
