"use client";

import { useEffect, useState, useMemo } from 'react';
import { useAuth } from '@/lib/auth-context';
import api from '@/lib/api';
import { 
  TrendingUp, 
  BarChart3, 
  Clock, 
  Zap, 
  ArrowUpRight, 
  ArrowDownRight,
  Loader2,
  Calendar
} from 'lucide-react';

export default function AnalyticsPage() {
  const { user, loading } = useAuth();
  const [todos, setTodos] = useState<any[]>([]);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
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
    if (!loading && user) fetchTodos();
  }, [user, loading]);

  const stats = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter(t => t.is_completed).length;
    const pending = total - completed;
    const completionRate = total === 0 ? 0 : Math.round((completed / total) * 100);
    return { total, completed, pending, completionRate };
  }, [todos]);

  if (loading || fetching) {
    return (
      <div className="h-[calc(100vh-80px)] flex flex-col items-center justify-center">
        <Loader2 className="w-10 h-10 text-indigo-600 animate-spin mb-4" />
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-10 max-w-6xl mx-auto w-full space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">Analytics Overview</h1>
        <p className="text-slate-500 text-lg">Detailed insights into your productivity and task management.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
           <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl">
                 <Zap className="w-6 h-6" />
              </div>
              <span className="flex items-center text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                 <ArrowUpRight className="w-3 h-3 mr-1" />
                 12%
              </span>
           </div>
           <p className="text-slate-500 text-sm font-medium">Productivity Score</p>
           <p className="text-3xl font-black text-slate-900 mt-1">84/100</p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
           <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-rose-50 text-rose-600 rounded-2xl">
                 <Clock className="w-6 h-6" />
              </div>
              <span className="flex items-center text-xs font-bold text-rose-600 bg-rose-50 px-2 py-1 rounded-full">
                 <ArrowDownRight className="w-3 h-3 mr-1" />
                 3%
              </span>
           </div>
           <p className="text-slate-500 text-sm font-medium">Avg. Completion Time</p>
           <p className="text-3xl font-black text-slate-900 mt-1">4.2 hrs</p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
           <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl">
                 <BarChart3 className="w-6 h-6" />
              </div>
              <span className="flex items-center text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                 <ArrowUpRight className="w-3 h-3 mr-1" />
                 8%
              </span>
           </div>
           <p className="text-slate-500 text-sm font-medium">Task Velocity</p>
           <p className="text-3xl font-black text-slate-900 mt-1">14/wk</p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
           <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl">
                 <TrendingUp className="w-6 h-6" />
              </div>
              <span className="flex items-center text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                 <ArrowUpRight className="w-3 h-3 mr-1" />
                 24%
              </span>
           </div>
           <p className="text-slate-500 text-sm font-medium">Completion Rate</p>
           <p className="text-3xl font-black text-slate-900 mt-1">{stats.completionRate}%</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900 mb-6">Activity Distribution</h3>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-bold text-slate-700">Completed Tasks</span>
                <span className="text-emerald-600 font-bold">{stats.completed}</span>
              </div>
              <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full rounded-full transition-all duration-1000" style={{ width: `${stats.completionRate}%` }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-bold text-slate-700">Active Tasks</span>
                <span className="text-amber-600 font-bold">{stats.pending}</span>
              </div>
              <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                <div className="bg-amber-500 h-full rounded-full transition-all duration-1000" style={{ width: `${100 - stats.completionRate}%` }}></div>
              </div>
            </div>
          </div>

          <div className="mt-12 p-6 bg-slate-50 rounded-2xl border border-slate-100">
             <div className="flex items-center gap-4 mb-4">
                <Calendar className="w-5 h-5 text-indigo-600" />
                <h4 className="font-bold text-slate-800">Peak Performance</h4>
             </div>
             <p className="text-slate-600 text-sm leading-relaxed">
               You are most productive on <span className="text-indigo-600 font-bold text-base">Tuesdays</span> between <span className="text-indigo-600 font-bold text-base">9:00 AM</span> and <span className="text-indigo-600 font-bold text-base">11:30 AM</span>.
             </p>
          </div>
        </div>

        <div className="bg-indigo-900 p-8 rounded-3xl shadow-xl text-white relative overflow-hidden">
           <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500 rounded-full blur-[100px] opacity-20 -mr-20 -mt-20"></div>
           <h3 className="text-xl font-bold mb-8 relative z-10">Productivity Insights</h3>
           
           <div className="space-y-8 relative z-10">
              <div className="flex gap-4">
                 <div className="w-10 h-10 shrink-0 bg-white/10 rounded-xl flex items-center justify-center border border-white/10">
                    <span className="font-black text-indigo-300">01</span>
                 </div>
                 <div>
                    <p className="font-bold text-indigo-100 mb-1 text-lg">Focus on high-impact tasks</p>
                    <p className="text-indigo-300/80 text-sm leading-relaxed">You tend to complete smaller tasks quickly, but high-impact tasks stay in "Pending" for 3 days longer on average.</p>
                 </div>
              </div>

              <div className="flex gap-4">
                 <div className="w-10 h-10 shrink-0 bg-white/10 rounded-xl flex items-center justify-center border border-white/10">
                    <span className="font-black text-indigo-300">02</span>
                 </div>
                 <div>
                    <p className="font-bold text-indigo-100 mb-1 text-lg">Morning Momentum</p>
                    <p className="text-indigo-300/80 text-sm leading-relaxed">Completing 3 tasks before noon increases your overall daily productivity by 42%.</p>
                 </div>
              </div>

              <div className="flex gap-4">
                 <div className="w-10 h-10 shrink-0 bg-white/10 rounded-xl flex items-center justify-center border border-white/10">
                    <span className="font-black text-indigo-300">03</span>
                 </div>
                 <div>
                    <p className="font-bold text-indigo-100 mb-1 text-lg">Consistency is key</p>
                    <p className="text-indigo-300/80 text-sm leading-relaxed">You've maintained a 4-day streak of completing all planned tasks. Keep it up!</p>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
