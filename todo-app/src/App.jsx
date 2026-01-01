import React from 'react';
import { useTodos } from './hooks/useTodos';
import TodoHeader from './components/TodoHeader';
import TodoForm from './components/TodoForm';
import TodoFilter from './components/TodoFilter';
import TodoList from './components/TodoList';

const App = () => {
  // Pull logic from our custom hook
  const { 
    addTodo, 
    toggleTodo, 
    deleteTodo, 
    filter, 
    setFilter, 
    filteredTodos, 
    activeCount 
  } = useTodos();

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-md bg-gray-800 rounded-xl shadow-2xl overflow-hidden border border-gray-700">
        
        <TodoHeader />
        
        <TodoForm onAdd={addTodo} />
        
        <TodoFilter 
          activeCount={activeCount} 
          filter={filter} 
          setFilter={setFilter} 
        />
        
        <TodoList 
          todos={filteredTodos} 
          onToggle={toggleTodo} 
          onDelete={deleteTodo} 
        />

      </div>
    </div>
  );
};

export default App;