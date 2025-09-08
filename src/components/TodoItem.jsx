import { useState } from "react";

const TodoItem = ({ todo, onToggle, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleUpdate = () => {
    if (editText.trim()) {
      onUpdate(todo.id, editText);
      setIsEditing(false);
    }
  };

  return (
    <li
      className={`flex justify-between items-center p-3 rounded shadow-sm ${
        todo.completed ? "bg-green-100 line-through" : "bg-gray-100"
      }`}
    >
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />

        {isEditing ? (
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="border px-2 py-1 rounded"
          />
        ) : (
          <span>{todo.text}</span>
        )}
      </div>

      <div className="flex items-center gap-2">
        {isEditing ? (
          <button
            onClick={handleUpdate}
            className="text-sm px-2 py-1 bg-blue-500 text-white rounded"
          >
            Save
          </button>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="text-sm px-2 py-1 bg-yellow-500 text-white rounded"
          >
            Edit
          </button>
        )}

        <button
          onClick={() => {
            if (confirm("Are you sure you want to delete this task?")) {
              onDelete(todo.id);
            }
          }}
          className="text-sm px-2 py-1 bg-red-500 text-white rounded"
        >
          Delete
        </button>
      </div>
    </li>
  );
};

export default TodoItem;
