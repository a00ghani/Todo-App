"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import Link from 'next/link';
import api from '@/lib/api';
import { useAuth } from '@/lib/auth-context';
import { CheckCircle2, Loader2, Lock, Mail, ArrowRight, LayoutTemplate } from 'lucide-react';

export default function LoginPage() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();

  const onSubmit = async (data: any) => {
    setError('');
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('username', data.email);
      formData.append('password', data.password);

      const res = await api.post('/auth/login', formData, {
        headers: { 'Content-Type': 'multipart/form-data' } 
      });
      
      const { access_token } = res.data;
      localStorage.setItem('token', access_token);
      
      const userRes = await api.get('/auth/me');
      const user = userRes.data;
      
      login(access_token, user);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Invalid email or password');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-white">
      {/* Left Side - Form */}
      <div className="flex-1 flex flex-col justify-center px-8 sm:px-12 lg:px-24 xl:px-32 relative z-10 bg-white">
        <div className="max-w-sm w-full mx-auto">
          
          <div className="mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-xs font-bold text-slate-600 uppercase tracking-wider mb-6">
              <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
              Secure Login
            </div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2">Welcome Back</h1>
            <p className="text-slate-500 text-lg">Enter your details to access your workspace.</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {error && (
              <div className="bg-rose-50 border-l-4 border-rose-500 text-rose-700 p-4 rounded-r-xl text-sm font-medium">
                {error}
              </div>
            )}
            
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Email</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors w-5 h-5" />
                <input
                  {...register('email', { required: 'Email is required' })}
                  type="email"
                  placeholder="name@company.com"
                  className={`w-full bg-slate-50 border ${errors.email ? 'border-rose-300 focus:ring-rose-500/10' : 'border-slate-200 focus:ring-indigo-500/10'} rounded-2xl px-12 py-4 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:border-indigo-600 transition-all font-medium`}
                />
              </div>
              {errors.email && <p className="text-rose-500 text-xs ml-1 font-bold">{errors.email.message as string}</p>}
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between ml-1">
                <label className="text-sm font-bold text-slate-700">Password</label>
                <a href="#" className="text-xs font-bold text-indigo-600 hover:text-indigo-700">Forgot password?</a>
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors w-5 h-5" />
                <input
                  {...register('password', { required: 'Password is required' })}
                  type="password"
                  placeholder="••••••••"
                  className={`w-full bg-slate-50 border ${errors.password ? 'border-rose-300 focus:ring-rose-500/10' : 'border-slate-200 focus:ring-indigo-500/10'} rounded-2xl px-12 py-4 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:border-indigo-600 transition-all font-medium`}
                />
              </div>
              {errors.password && <p className="text-rose-500 text-xs ml-1 font-bold">{errors.password.message as string}</p>}
            </div>

            <button 
              type="submit" 
              disabled={submitting}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-2xl shadow-xl shadow-indigo-200 transition-all active:scale-[0.98] disabled:opacity-70 disabled:pointer-events-none flex items-center justify-center gap-2 group"
            >
              {submitting ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="mt-10 text-center">
            <p className="text-slate-500 font-medium">
              Don't have an account?{' '}
              <Link href="/register" className="text-indigo-600 font-bold hover:underline transition-all">
                Create an account
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Right Side - Visual */}
      <div className="hidden lg:flex flex-1 bg-slate-900 relative overflow-hidden items-center justify-center p-12">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-violet-900 opacity-90 z-0"></div>
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-indigo-400 rounded-full blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-violet-400 rounded-full blur-3xl opacity-30"></div>
        
        <div className="relative z-10 max-w-lg text-white">
          <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8 border border-white/20 shadow-2xl">
             <LayoutTemplate className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-5xl font-black tracking-tight mb-6 leading-tight">
            Organize your work, <br/>
            <span className="text-indigo-200">amplify your life.</span>
          </h2>
          <p className="text-lg text-indigo-100/80 leading-relaxed mb-8">
            TaskFlow is the minimalist productivity tool designed to help you focus on what matters most. Join thousands of users achieving more every day.
          </p>
          
          <div className="flex items-center gap-4">
             <div className="flex -space-x-3">
               {[1,2,3,4].map(i => (
                 <div key={i} className="w-10 h-10 rounded-full border-2 border-indigo-900 bg-slate-200" style={{ backgroundImage: `url(https://i.pravatar.cc/100?img=${i + 10})`, backgroundSize: 'cover' }}></div>
               ))}
             </div>
             <div className="text-sm font-medium text-indigo-200">
               <span className="text-white font-bold">1k+</span> active users
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}