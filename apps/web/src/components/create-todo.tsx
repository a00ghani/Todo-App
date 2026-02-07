"use client";

import { useState } from 'react';
import api from '@/lib/api';
import { Plus, Loader2, Command } from 'lucide-react';

export default function CreateTodo({ onCreated }: { onCreated: () => void }) {
  const [title, setTitle] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setSubmitting(true);
    try {
      console.log('Creating todo with title:', title);
      const res = await api.post('/todos/', { title });
      console.log('Todo created successfully:', res.data);
      setTitle('');
      // Small delay to ensure DB consistency in some environments (like SQLite)
      setTimeout(() => {
        onCreated();
      }, 500);
    } catch (err) {
      console.error('Failed to create todo', err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form 
      onSubmit={handleSubmit} 
      className="group relative w-full flex items-center gap-2"
    >
      <div className="absolute left-4 text-slate-400 group-focus-within:text-indigo-500 transition-colors">
        {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Plus className="w-5 h-5" />}
      </div>
      
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add a new task..."
        className="w-full bg-white border border-slate-200 rounded-2xl py-4 pl-12 pr-32 text-slate-700 placeholder:text-slate-400 shadow-sm focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-medium"
        disabled={submitting}
      />
      
      <div className="absolute right-2 flex items-center gap-2">
         <div className="hidden sm:flex items-center gap-1 px-2 py-1 bg-slate-100 rounded border border-slate-200 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            <span>Enter</span>
         </div>
         <button 
          type="submit" 
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl text-sm font-bold transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none shadow-md shadow-indigo-200"
          disabled={submitting || !title.trim()}
        >
          Add
        </button>
      </div>
    </form>
  );
}