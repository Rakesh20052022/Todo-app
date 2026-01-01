import React from 'react';

const TodoFilter = ({ activeCount, filter, setFilter }) => {
  const filters = ['all', 'active', 'completed'];

  return (
    <div className="flex justify-between items-center px-6 py-3 border-b border-gray-700 bg-gray-800/50 text-xs text-gray-400">
      <span>{activeCount} items left</span>
      <div className="flex gap-3 font-medium">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`capitalize transition-colors ${
              filter === f ? 'text-blue-400' : 'hover:text-gray-200'
            }`}
          >
            {f}
          </button>
        ))}
      </div>
    </div>
  );
};

export default TodoFilter;