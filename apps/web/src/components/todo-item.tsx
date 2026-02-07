"use client";

import { useState, useRef, useEffect } from 'react';
import api from '@/lib/api';
import { Trash2, CheckCircle, Circle, Edit2, X, Check, Calendar, GripVertical } from 'lucide-react';

export default function TodoItem({ todo, onUpdate }: { todo: any; onUpdate: () => void }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  const toggleComplete = async () => {
    setIsLoading(true);
    try {
      await api.patch(`/todos/${todo.id}`, { is_completed: !todo.is_completed });
      onUpdate();
    } catch (err) {
      console.error('Failed to update todo', err);
    } finally {
      setIsLoading(false);
    }
  };

  const deleteTodo = async () => {
    if (!confirm('Are you sure you want to delete this task?')) return;
    setIsLoading(true);
    try {
      await api.delete(`/todos/${todo.id}`);
      onUpdate();
    } catch (err) {
      console.error('Failed to delete todo', err);
      setIsLoading(false);
    }
  };

  const handleEdit = async () => {
    if (!editTitle.trim() || editTitle === todo.title) {
      setIsEditing(false);
      setEditTitle(todo.title);
      return;
    }

    setIsLoading(true);
    try {
      await api.patch(`/todos/${todo.id}`, { title: editTitle });
      setIsEditing(false);
      onUpdate();
    } catch (err) {
      console.error('Failed to update todo title', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleEdit();
    if (e.key === 'Escape') {
      setIsEditing(false);
      setEditTitle(todo.title);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className={`group flex items-center gap-3 p-4 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md hover:border-indigo-200 transition-all duration-300 ${isLoading ? 'opacity-60 pointer-events-none' : ''}`}>
      
      {/* Drag Handle Placeholder (Visual only) */}
      <div className="text-slate-300 cursor-grab opacity-0 group-hover:opacity-100 transition-opacity hidden sm:block">
        <GripVertical className="w-4 h-4" />
      </div>

      <button 
        onClick={toggleComplete}
        className="relative shrink-0 transition-transform duration-200 hover:scale-110 active:scale-95"
      >
        {todo.is_completed ? (
          <CheckCircle className="text-emerald-500 w-6 h-6 fill-emerald-50" />
        ) : (
          <Circle className="text-slate-300 w-6 h-6 hover:text-indigo-500 hover:stroke-[2.5px] transition-all" />
        )}
      </button>

      <div className="flex-1 min-w-0">
        {isEditing ? (
          <div className="flex items-center gap-2">
            <input
              ref={inputRef}
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              onKeyDown={handleKeyDown}
              className="w-full bg-slate-50 border border-indigo-300 rounded-lg px-3 py-1.5 text-slate-800 font-medium focus:outline-none focus:ring-4 focus:ring-indigo-500/10"
            />
            <div className="flex items-center gap-1 shrink-0">
              <button onClick={handleEdit} className="p-1.5 text-white bg-emerald-500 hover:bg-emerald-600 rounded-lg shadow-sm transition-colors">
                <Check size={16} />
              </button>
              <button 
                onClick={() => { setIsEditing(false); setEditTitle(todo.title); }} 
                className="p-1.5 text-slate-500 hover:bg-rose-100 hover:text-rose-600 rounded-lg transition-colors"
              >
                <X size={16} />
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col">
             <span className={`text-sm sm:text-base font-medium transition-all duration-300 truncate ${todo.is_completed ? 'line-through text-slate-400 decoration-slate-300' : 'text-slate-700'}`}>
              {todo.title}
            </span>
            <div className="flex items-center gap-2 mt-0.5">
               <span className="flex items-center gap-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider bg-slate-50 px-2 py-0.5 rounded border border-slate-100">
                 <Calendar className="w-3 h-3" />
                 {formatDate(todo.created_at)}
               </span>
               {todo.is_completed && (
                  <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 uppercase tracking-wider">
                    Done
                  </span>
               )}
            </div>
          </div>
        )}
      </div>

      {!isEditing && (
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button 
            onClick={() => setIsEditing(true)}
            className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors"
            title="Edit task"
          >
            <Edit2 size={18} />
          </button>
          <button 
            onClick={deleteTodo}
            className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
            title="Delete task"
          >
            <Trash2 size={18} />
          </button>
        </div>
      )}
    </div>
  );
}