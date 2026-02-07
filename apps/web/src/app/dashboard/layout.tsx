"use client";

import { useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { 
  LogOut, 
  CheckCircle2, 
  LayoutDashboard, 
  Settings, 
  Bell,
  Menu,
  X,
  CalendarDays,
  PieChart,
  Check,
  Zap
} from 'lucide-react';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, logout, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isPricingOpen, setIsPricingOpen] = useState(false);

  const currentDate = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  const navItems = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Analytics', href: '/dashboard/analytics', icon: PieChart },
    { name: 'Settings', href: '/dashboard/settings', icon: Settings },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center">
        <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const PricingModal = () => (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300" onClick={() => setIsPricingOpen(false)}></div>
      <div className="bg-white w-full max-w-5xl rounded-[32px] shadow-2xl overflow-hidden relative z-10 animate-in zoom-in-95 duration-300 flex flex-col md:flex-row">
        
        {/* Close Button */}
        <button 
          onClick={() => setIsPricingOpen(false)}
          className="absolute top-6 right-6 p-2 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors z-20"
        >
          <X className="w-5 h-5 text-slate-500" />
        </button>

        {/* Pricing Content */}
        <div className="flex-1 p-8 lg:p-12">
          <div className="mb-10 text-center md:text-left">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-2">Upgrade Your Productivity</h2>
            <p className="text-slate-500">Choose the plan that's right for you.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Free Plan */}
            <div className="p-6 rounded-3xl border border-slate-100 bg-slate-50 flex flex-col">
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Basic</p>
              <div className="mb-6">
                <span className="text-4xl font-black text-slate-900">$0</span>
                <span className="text-slate-400 font-bold ml-1">/mo</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1 text-sm font-medium text-slate-600">
                <li className="flex items-center gap-3"><Check className="w-4 h-4 text-emerald-500" /> Up to 50 tasks</li>
                <li className="flex items-center gap-3"><Check className="w-4 h-4 text-emerald-500" /> Basic analytics</li>
                <li className="flex items-center gap-3"><Check className="w-4 h-4 text-emerald-500" /> 1 active device</li>
              </ul>
              <button disabled className="w-full py-3 bg-white border border-slate-200 rounded-xl font-bold text-slate-400 cursor-not-allowed">Current Plan</button>
            </div>

            {/* Pro Plan */}
            <div className="p-6 rounded-3xl border-2 border-indigo-600 bg-white shadow-xl shadow-indigo-100 flex flex-col relative scale-105 z-10">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full">Most Popular</div>
              <p className="text-xs font-black text-indigo-600 uppercase tracking-widest mb-4">Pro</p>
              <div className="mb-6">
                <span className="text-4xl font-black text-slate-900">$12</span>
                <span className="text-slate-400 font-bold ml-1">/mo</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1 text-sm font-medium text-slate-600">
                <li className="flex items-center gap-3"><Check className="w-4 h-4 text-indigo-500" /> Unlimited tasks</li>
                <li className="flex items-center gap-3"><Check className="w-4 h-4 text-indigo-500" /> Advanced insights</li>
                <li className="flex items-center gap-3"><Check className="w-4 h-4 text-indigo-500" /> 5 active devices</li>
                <li className="flex items-center gap-3"><Check className="w-4 h-4 text-indigo-500" /> Smart reminders</li>
              </ul>
              <button className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold shadow-lg shadow-indigo-100 transition-all active:scale-95">Upgrade to Pro</button>
            </div>

            {/* Business Plan */}
            <div className="p-6 rounded-3xl border border-slate-100 bg-slate-50 flex flex-col">
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Business</p>
              <div className="mb-6">
                <span className="text-4xl font-black text-slate-900">$29</span>
                <span className="text-slate-400 font-bold ml-1">/mo</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1 text-sm font-medium text-slate-600">
                <li className="flex items-center gap-3"><Check className="w-4 h-4 text-emerald-500" /> Everything in Pro</li>
                <li className="flex items-center gap-3"><Check className="w-4 h-4 text-emerald-500" /> Team collaboration</li>
                <li className="flex items-center gap-3"><Check className="w-4 h-4 text-emerald-500" /> API Access</li>
                <li className="flex items-center gap-3"><Check className="w-4 h-4 text-emerald-500" /> Priority support</li>
              </ul>
              <button className="w-full py-3 bg-white hover:bg-slate-100 border border-slate-200 rounded-xl font-bold text-slate-900 transition-all active:scale-95">Contact Sales</button>
            </div>
          </div>
        </div>

        {/* Visual Sidebar in Modal */}
        <div className="hidden md:flex w-72 bg-slate-900 p-8 flex-col justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-violet-900 opacity-60"></div>
          <div className="relative z-10 text-white">
            <Zap className="w-12 h-12 text-indigo-300 mb-6" />
            <h3 className="text-2xl font-black mb-4">Unlock Full Potential</h3>
            <p className="text-indigo-100/70 text-sm leading-relaxed mb-6">Gain access to powerful features designed to supercharge your workflow.</p>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest">
                <div className="w-6 h-6 bg-white/10 rounded flex items-center justify-center">1</div>
                Advanced Charts
              </div>
              <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest">
                <div className="w-6 h-6 bg-white/10 rounded flex items-center justify-center">2</div>
                Team Sync
              </div>
              <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest">
                <div className="w-6 h-6 bg-white/10 rounded flex items-center justify-center">3</div>
                AI Suggestions
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900 font-sans">
      
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex flex-col w-72 bg-white border-r border-slate-200 fixed h-full z-20">
        <div className="p-8 flex items-center gap-3">
          <div className="bg-gradient-to-br from-indigo-600 to-violet-600 p-2.5 rounded-xl shadow-lg shadow-indigo-200">
            <CheckCircle2 className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700">
            TaskFlow
          </span>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link 
                key={item.name}
                href={item.href}
                className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl font-semibold transition-all ${
                  isActive 
                    ? 'bg-indigo-50 text-indigo-700 shadow-sm' 
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 m-4 bg-slate-900 rounded-2xl text-white relative overflow-hidden group">
          <div className="absolute top-0 right-0 -mt-2 -mr-2 w-20 h-20 bg-indigo-500 rounded-full blur-2xl opacity-40 group-hover:scale-150 transition-transform duration-700"></div>
          <p className="text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">Pro Plan</p>
          <p className="font-bold text-sm mb-3">Upgrade for more features</p>
          <button 
            onClick={() => setIsPricingOpen(true)}
            className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 rounded-lg text-xs font-bold transition-colors shadow-lg shadow-indigo-500/20"
          >
            View Plans
          </button>
        </div>

        <div className="p-4 border-t border-slate-100">
          <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-3 text-rose-500 hover:bg-rose-50 rounded-xl font-medium transition-colors">
            <LogOut className="w-5 h-5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:ml-72 min-h-screen flex flex-col">
        
        {/* Header */}
        <header className="h-20 px-8 flex items-center justify-between bg-white/80 backdrop-blur-md sticky top-0 z-10 border-b border-slate-200/50">
          <div className="flex items-center gap-4 lg:hidden">
             <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 text-slate-600">
               <Menu className="w-6 h-6" />
             </button>
             <div className="bg-indigo-600 p-1.5 rounded-lg">
                <CheckCircle2 className="text-white w-5 h-5" />
             </div>
          </div>
          
          <div className="hidden lg:flex items-center gap-2 text-slate-400 text-sm font-medium">
            <CalendarDays className="w-4 h-4" />
            <span>{currentDate}</span>
          </div>

          <div className="flex items-center gap-6">
            <button className="relative p-2 text-slate-400 hover:text-indigo-600 transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-900">{user?.full_name || 'User'}</p>
                <p className="text-xs text-slate-500">{user?.email}</p>
              </div>
              <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-bold border-2 border-white shadow-sm">
                {user?.email?.charAt(0).toUpperCase()}
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1">
          {children}
        </div>
      </main>

      {/* Pricing Modal */}
      {isPricingOpen && <PricingModal />}

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm">
           <div className="w-72 bg-white h-full p-8 flex flex-col animate-in slide-in-from-left duration-300">
              <div className="flex items-center justify-between mb-10">
                 <div className="flex items-center gap-3">
                    <CheckCircle2 className="text-indigo-600 w-6 h-6" />
                    <span className="font-bold text-xl">TaskFlow</span>
                 </div>
                 <button onClick={() => setMobileMenuOpen(false)}>
                   <X className="w-6 h-6 text-slate-500" />
                 </button>
              </div>
              <nav className="flex-1 space-y-4">
                 {navItems.map((item) => (
                    <Link 
                      key={item.name}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-4 text-slate-600 font-bold text-lg p-2"
                    >
                      <item.icon className="w-6 h-6" />
                      <span>{item.name}</span>
                    </Link>
                 ))}
                 <button 
                   onClick={() => { setMobileMenuOpen(false); setIsPricingOpen(true); }}
                   className="flex items-center gap-4 text-indigo-600 font-bold text-lg p-2 w-full text-left"
                 >
                    <Zap className="w-6 h-6" />
                    <span>View Plans</span>
                 </button>
              </nav>
              <button onClick={logout} className="flex items-center gap-4 text-rose-500 font-bold text-lg p-2 mt-auto">
                <LogOut className="w-6 h-6" />
                <span>Sign Out</span>
              </button>
           </div>
        </div>
      )}
    </div>
  );
}