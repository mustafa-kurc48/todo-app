import { useState } from 'react';

export default function TodoItem({ todo, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleSave = () => {
    if(editText.trim()) {
      onUpdate(todo.id, editText);
      setIsEditing(false);
    }
  };

  return (
    <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg bg-gray-50 shadow-sm">
      {isEditing ? (
        <input 
          type="text" 
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          className="flex-1 border border-blue-400 rounded px-2 py-1 mr-2 outline-none"
          autoFocus
        />
      ) : (
        <span className="flex-1 text-gray-700">{todo.text}</span>
      )}

      <div className="flex gap-2">
        {isEditing ? (
          <button onClick={handleSave} className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 transition">Kaydet</button>
        ) : (
          <button onClick={() => setIsEditing(true)} className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 transition">Düzenle</button>
        )}
        <button onClick={() => onDelete(todo.id)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition">Sil</button>
      </div>
    </div>
  );
}