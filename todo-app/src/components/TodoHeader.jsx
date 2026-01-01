import React from 'react';
import { Calendar } from 'lucide-react';

const TodoHeader = () => {
  return (
    <div className="p-6 bg-gradient-to-r from-blue-600 to-purple-600">
      <h1 className="text-3xl font-bold text-white tracking-tight">Tasks</h1>
      <p className="text-blue-100 mt-1 flex items-center gap-2 text-sm opacity-90">
        <Calendar size={16} />
        {new Date().toLocaleDateString('en-US', {
          weekday: 'long',
          month: 'long',
          day: 'numeric',
        })}
      </p>
    </div>
  );
};

export default TodoHeader;