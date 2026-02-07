"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import Link from 'next/link';
import api from '@/lib/api';
import { useAuth } from '@/lib/auth-context';
import { CheckCircle2, Loader2, Lock, Mail, User, ArrowRight, Sparkles } from 'lucide-react';

export default function RegisterPage() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();

  const onSubmit = async (data: any) => {
    setError('');
    setSubmitting(true);
    try {
      const res = await api.post('/auth/register', {
        email: data.email,
        password: data.password,
        full_name: data.full_name
      });
      
      const { access_token, ...user } = res.data;
      login(access_token, user);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Registration failed. Email might already be in use.');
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
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-100 text-xs font-bold text-emerald-700 uppercase tracking-wider mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Free Account
            </div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2">Create Account</h1>
            <p className="text-slate-500 text-lg">Start your journey with TaskFlow today.</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {error && (
              <div className="bg-rose-50 border-l-4 border-rose-500 text-rose-700 p-4 rounded-r-xl text-sm font-medium">
                {error}
              </div>
            )}

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-600 transition-colors w-5 h-5" />
                <input
                  {...register('full_name')}
                  type="text"
                  placeholder="John Doe"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-12 py-4 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-600 transition-all font-medium"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Email</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-600 transition-colors w-5 h-5" />
                <input
                  {...register('email', { required: 'Email is required' })}
                  type="email"
                  placeholder="name@company.com"
                  className={`w-full bg-slate-50 border ${errors.email ? 'border-rose-300 focus:ring-rose-500/10' : 'border-slate-200 focus:ring-emerald-500/10'} rounded-2xl px-12 py-4 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:border-emerald-600 transition-all font-medium`}
                />
              </div>
              {errors.email && <p className="text-rose-500 text-xs ml-1 font-bold">{errors.email.message as string}</p>}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Password</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-600 transition-colors w-5 h-5" />
                <input
                  {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Password must be at least 6 characters' } })}
                  type="password"
                  placeholder="••••••••"
                  className={`w-full bg-slate-50 border ${errors.password ? 'border-rose-300 focus:ring-rose-500/10' : 'border-slate-200 focus:ring-emerald-500/10'} rounded-2xl px-12 py-4 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:border-emerald-600 transition-all font-medium`}
                />
              </div>
              {errors.password && <p className="text-rose-500 text-xs ml-1 font-bold">{errors.password.message as string}</p>}
            </div>

            <button 
              type="submit" 
              disabled={submitting}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-2xl shadow-xl shadow-emerald-200 transition-all active:scale-[0.98] disabled:opacity-70 disabled:pointer-events-none flex items-center justify-center gap-2 group"
            >
              {submitting ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <span>Create Account</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="mt-10 text-center">
            <p className="text-slate-500 font-medium">
              Already have an account?{' '}
              <Link href="/login" className="text-emerald-600 font-bold hover:underline transition-all">
                Sign in instead
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Right Side - Visual */}
      <div className="hidden lg:flex flex-1 bg-slate-900 relative overflow-hidden items-center justify-center p-12">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-600 to-teal-900 opacity-90 z-0"></div>
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-emerald-400 rounded-full blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-teal-400 rounded-full blur-3xl opacity-30"></div>
        
        <div className="relative z-10 max-w-lg text-white">
          <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8 border border-white/20 shadow-2xl">
             <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-5xl font-black tracking-tight mb-6 leading-tight">
            Join the future of <br/>
            <span className="text-emerald-200">productivity.</span>
          </h2>
          <p className="text-lg text-emerald-100/80 leading-relaxed mb-8">
            Get access to premium tools, collaborative features, and insightful analytics. It's time to take control of your tasks.
          </p>
          
          <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10">
            <div className="flex items-center gap-4 mb-2">
               <CheckCircle2 className="text-emerald-300 w-5 h-5" />
               <span className="font-bold">Unlimited Tasks</span>
            </div>
            <div className="flex items-center gap-4 mb-2">
               <CheckCircle2 className="text-emerald-300 w-5 h-5" />
               <span className="font-bold">Smart Reminders</span>
            </div>
            <div className="flex items-center gap-4">
               <CheckCircle2 className="text-emerald-300 w-5 h-5" />
               <span className="font-bold">Real-time Sync</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}