import { useState } from 'react';
import { initialTodos } from '../interfaces/todo';
import TodoItem from '../components/TodoItem';

export default function Home() {
  const [todos, setTodos] = useState(initialTodos);
  const [newTodo, setNewTodo] = useState("");

  // 1. EKLEME İŞLEMİ
  const handleAdd = (e) => {
    e.preventDefault();
    if (!newTodo.trim()) return;
    const newTask = { id: Date.now(), text: newTodo, completed: false };
    setTodos([...todos, newTask]);
    setNewTodo("");
  };

  // 3. GÜNCELLEME İŞLEMİ
  const handleUpdate = (id, newText) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, text: newText } : todo
    ));
  };

  // 4. SİLME İŞLEMİ
  const handleDelete = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div className="min-h-screen bg-cyan-500 py-10 px-4 font-sans">
      <div className="max-w-md mx-auto bg-white shadow-xl rounded-xl p-6">
        <h1 className="text-3xl font-bold text-center text-slate-800 mb-6">TODO App</h1>
        
        {/* Ekleme Formu */}
        <form onSubmit={handleAdd} className="flex gap-2 mb-6">
          <input 
            type="text" 
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            placeholder="Yeni bir görev yaz..." 
            className="flex-1 border border-slate-300 rounded-lg px-4 py-2 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
          />
          <button type="submit" className="bg-blue-600 text-white font-semibold px-5 py-2 rounded-lg hover:bg-blue-700 transition">
            Ekle
          </button>
        </form>

        {/* 2. LİSTELEME İŞLEMİ */}
        <div className="flex flex-col gap-3">
          {todos.length === 0 ? (
            <p className="text-center text-slate-500 italic mt-4">Harika, yapılacak iş kalmadı!</p>
          ) : (
            todos.map(todo => (
              <TodoItem 
                key={todo.id} 
                todo={todo} 
                onUpdate={handleUpdate} 
                onDelete={handleDelete} 
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}