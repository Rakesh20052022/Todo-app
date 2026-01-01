import React from 'react';
import { Trash2, CheckCircle, Circle } from 'lucide-react';

const TodoList = ({ todos, onToggle, onDelete }) => {
  if (todos.length === 0) {
    return (
      <div className="p-10 text-center text-gray-500">
        <p>No tasks found...</p>
      </div>
    );
  }

  return (
    <div className="max-h-[60vh] overflow-y-auto custom-scrollbar">
      <ul className="divide-y divide-gray-700">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="group flex items-center justify-between p-4 hover:bg-gray-750 transition-colors duration-200"
          >
            <div className="flex items-center gap-3 overflow-hidden">
              <button
                onClick={() => onToggle(todo.id)}
                className={`flex-shrink-0 transition-colors ${
                  todo.completed
                    ? 'text-green-500'
                    : 'text-gray-500 hover:text-blue-400'
                }`}
              >
                {todo.completed ? <CheckCircle size={22} /> : <Circle size={22} />}
              </button>
              <span
                className={`truncate text-lg transition-all duration-300 ${
                  todo.completed ? 'line-through text-gray-500' : 'text-gray-100'
                }`}
              >
                {todo.text}
              </span>
            </div>

            <button
              onClick={() => onDelete(todo.id)}
              className="opacity-0 group-hover:opacity-100 text-gray-500 hover:text-red-400 p-2 rounded transition-all duration-200"
            >
              <Trash2 size={18} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;