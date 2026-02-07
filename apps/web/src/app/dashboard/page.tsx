"use client";

import { useEffect, useState, useMemo } from 'react';
import { useAuth } from '@/lib/auth-context';
import api from '@/lib/api';
import CreateTodo from '@/components/create-todo';
import TodoItem from '@/components/todo-item';
import { 
  ListTodo, 
  Search, 
  Loader2,
  CheckCircle2
} from 'lucide-react';

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const [todos, setTodos] = useState<any[]>([]);
  const [fetching, setFetching] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'completed'>('all');

  const fetchTodos = async () => {
    try {
      const res = await api.get('/todos/');
      setTodos(res.data);
    } catch (err) {
      console.error('Failed to fetch todos', err);
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    if (!loading && user) {
       fetchTodos();
    }
  }, [user, loading]);

  const filteredTodos = useMemo(() => {
    const result = todos.filter(todo => {
      const title = todo.title || '';
      const matchesSearch = title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = 
        filterStatus === 'all' ? true :
        filterStatus === 'active' ? !todo.is_completed :
        todo.is_completed;
      return matchesSearch && matchesFilter;
    }).sort((a, b) => {
      if (a.is_completed !== b.is_completed) {
        return Number(a.is_completed) - Number(b.is_completed);
      }
      const dateA = new Date(a.created_at).getTime();
      const dateB = new Date(b.created_at).getTime();
      if (isNaN(dateA) || isNaN(dateB)) return 0;
      return dateB - dateA;
    });
    return result;
  }, [todos, searchQuery, filterStatus]);

  const stats = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter(t => t.is_completed).length;
    const pending = total - completed;
    const progress = total === 0 ? 0 : Math.round((completed / total) * 100);
    return { total, completed, pending, progress };
  }, [todos]);

  if (loading || (fetching && !todos.length && !user)) {
    return (
      <div className="h-[calc(100vh-80px)] flex flex-col items-center justify-center">
        <Loader2 className="w-10 h-10 text-indigo-600 animate-spin mb-4" />
        <p className="text-slate-500 font-medium tracking-wide">Loading tasks...</p>
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-10 max-w-6xl mx-auto w-full space-y-8 animate-in fade-in duration-500">
      
      {/* Greeting & Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-4">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
            Good Morning, {user?.full_name?.split(' ')[0] || 'Friend'}!
          </h1>
          <p className="text-slate-500">Here's what's happening with your tasks today.</p>
        </div>
        
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between card-hover group">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">Total Tasks</p>
              <p className="text-3xl font-black text-slate-900">{stats.total}</p>
            </div>
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg group-hover:bg-indigo-600 group-hover:text-white transition-colors">
              <ListTodo className="w-5 h-5" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between card-hover group">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">Pending</p>
              <p className="text-3xl font-black text-slate-900">{stats.pending}</p>
            </div>
            <div className="p-2 bg-amber-50 text-amber-600 rounded-lg group-hover:bg-amber-500 group-hover:text-white transition-colors">
              <Loader2 className="w-5 h-5" />
            </div>
          </div>
          <div className="w-full bg-slate-100 h-1.5 rounded-full mt-4 overflow-hidden">
            <div className="bg-amber-500 h-full rounded-full transition-all duration-1000" style={{ width: `${(stats.pending / (stats.total || 1)) * 100}%` }}></div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between card-hover group">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">Completed</p>
              <p className="text-3xl font-black text-slate-900">{stats.completed}</p>
            </div>
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg group-hover:bg-emerald-500 group-hover:text-white transition-colors">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <div className="w-full bg-slate-100 h-1.5 rounded-full mt-4 overflow-hidden">
            <div className="bg-emerald-500 h-full rounded-full transition-all duration-1000" style={{ width: `${stats.progress}%` }}></div>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-indigo-600 to-violet-700 p-6 rounded-2xl shadow-lg text-white flex flex-col justify-between">
           <div>
             <p className="text-indigo-100 text-xs font-bold uppercase tracking-wider mb-1 text-center">Completion Rate</p>
             <p className="text-3xl font-black text-center">{stats.progress}%</p>
           </div>
           <div className="w-full bg-white/20 h-1.5 rounded-full mt-4 overflow-hidden">
              <div className="bg-white h-full rounded-full transition-all duration-1000" style={{ width: `${stats.progress}%` }}></div>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
             <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                <h3 className="font-bold text-lg text-slate-800 flex items-center gap-2">
                  <ListTodo className="w-5 h-5 text-indigo-500" />
                  Your Tasks
                </h3>
                
                <div className="flex bg-slate-100/80 p-1 rounded-xl w-full sm:w-auto">
                  {(['all', 'active', 'completed'] as const).map((status) => (
                    <button
                      key={status}
                      onClick={() => setFilterStatus(status)}
                      className={`flex-1 sm:flex-none px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                        filterStatus === status 
                          ? 'bg-white text-indigo-600 shadow-sm' 
                          : 'text-slate-500 hover:text-slate-700'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
             </div>

             <div className="p-6 bg-slate-50/50">
                <CreateTodo onCreated={fetchTodos} />
             </div>

             <div className="p-6 space-y-3 min-h-[300px]">
                {filteredTodos.length === 0 ? (
                  <div className="h-64 flex flex-col items-center justify-center text-center opacity-60">
                     <div className="bg-slate-100 p-4 rounded-full mb-4">
                       <Search className="w-8 h-8 text-slate-400" />
                     </div>
                     <p className="text-slate-500 font-medium">No tasks found matching your filters.</p>
                     <button onClick={() => setFilterStatus('all')} className="mt-2 text-indigo-600 font-bold text-sm hover:underline">Clear filters</button>
                  </div>
                ) : (
                  filteredTodos.map((todo) => (
                    <TodoItem key={todo.id} todo={todo} onUpdate={fetchTodos} />
                  ))
                )}
             </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6">
             <h3 className="font-bold text-slate-800 mb-4">Quick Search</h3>
             <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Type to search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-10 py-3 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                />
             </div>
          </div>

           <div className="bg-indigo-900 rounded-3xl shadow-lg p-6 text-white relative overflow-hidden group cursor-pointer">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500 rounded-full blur-3xl opacity-20 -mr-10 -mt-10 group-hover:scale-110 transition-transform"></div>
              <h3 className="font-bold text-lg mb-2 relative z-10">Productivity Streak</h3>
              <p className="text-indigo-200 text-sm relative z-10 leading-relaxed">
                You've completed <span className="text-white font-bold">{stats.completed}</span> tasks today. Keep up the amazing momentum!
              </p>
           </div>
        </div>
      </div>
    </div>
  );
}
