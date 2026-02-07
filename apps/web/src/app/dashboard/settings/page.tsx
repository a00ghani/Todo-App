"use client";

import { useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { 
  User, 
  Mail, 
  Lock, 
  Bell, 
  Shield, 
  Smartphone,
  Check,
  Loader2,
  Camera,
  LogOut,
  MapPin,
  Laptop,
  Smartphone as PhoneIcon,
  ShieldCheck,
  ToggleLeft as Toggle,
  ToggleRight as ToggleOn
} from 'lucide-react';

type SettingsTab = 'profile' | 'security' | 'notifications' | 'devices';

export default function SettingsPage() {
  const { user, loading } = useAuth();
  const [activeTab, setActiveTab] = useState<SettingsTab>('profile');
  const [updating, setUpdating] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSave = () => {
    setUpdating(true);
    setTimeout(() => {
      setUpdating(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }, 1000);
  };

  if (loading) {
    return (
      <div className="h-[calc(100vh-80px)] flex flex-col items-center justify-center">
        <Loader2 className="w-10 h-10 text-indigo-600 animate-spin mb-4" />
      </div>
    );
  }

  const renderProfile = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-8">
        <div className="flex items-center gap-6">
          <div className="relative group">
            <div className="w-24 h-24 bg-indigo-100 rounded-3xl flex items-center justify-center text-indigo-700 text-3xl font-black border-4 border-white shadow-xl">
              {user?.email?.charAt(0).toUpperCase()}
            </div>
            <button className="absolute -bottom-2 -right-2 p-2 bg-slate-900 text-white rounded-xl shadow-lg hover:bg-indigo-600 transition-colors">
              <Camera className="w-4 h-4" />
            </button>
          </div>
          <div>
            <h4 className="font-bold text-slate-800 text-lg">Profile Photo</h4>
            <p className="text-slate-400 text-sm">PNG, JPG max 10MB</p>
            <div className="flex gap-3 mt-3">
              <button className="text-xs font-bold text-indigo-600 hover:underline">Change Photo</button>
              <button className="text-xs font-bold text-rose-500 hover:underline">Remove</button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input 
                type="text" 
                defaultValue={user?.full_name || ''} 
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-12 py-3.5 text-slate-900 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-medium"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input 
                type="email" 
                defaultValue={user?.email || ''} 
                disabled
                className="w-full bg-slate-100 border border-slate-200 rounded-2xl px-12 py-3.5 text-slate-500 cursor-not-allowed font-medium"
              />
            </div>
          </div>
        </div>

        <div className="space-y-2 pt-4">
          <label className="text-sm font-bold text-slate-700 ml-1">Timezone</label>
          <select className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-3.5 text-slate-900 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all appearance-none font-medium">
            <option>UTC -05:00 (Eastern Time)</option>
            <option>UTC +00:00 (London)</option>
            <option>UTC +01:00 (Paris)</option>
            <option>UTC +05:30 (Mumbai)</option>
          </select>
        </div>
      </div>

      <div className="bg-rose-50 p-8 rounded-3xl border border-rose-100 space-y-4">
        <h4 className="text-rose-800 font-bold text-lg">Danger Zone</h4>
        <p className="text-rose-600/80 text-sm">Once you delete your account, there is no going back. Please be certain.</p>
        <button className="px-6 py-3 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-bold shadow-lg shadow-rose-200 transition-all">
          Delete Account
        </button>
      </div>
    </div>
  );

  const renderSecurity = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-8">
        <div>
          <h4 className="font-bold text-slate-800 text-lg mb-1">Change Password</h4>
          <p className="text-slate-500 text-sm">Update your password to keep your account secure.</p>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">Current Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input type="password" placeholder="••••••••" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-12 py-3.5 text-slate-900 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-medium" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">New Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input type="password" placeholder="••••••••" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-12 py-3.5 text-slate-900 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-medium" />
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-100">
           <div className="flex items-center justify-between p-4 bg-indigo-50 rounded-2xl">
              <div className="flex items-center gap-4">
                 <ShieldCheck className="text-indigo-600 w-6 h-6" />
                 <div>
                    <p className="font-bold text-indigo-900">Two-Factor Authentication</p>
                    <p className="text-indigo-700/70 text-xs font-medium">Add an extra layer of security to your account.</p>
                 </div>
              </div>
              <button className="px-4 py-2 bg-indigo-600 text-white text-xs font-bold rounded-xl shadow-md">Enable</button>
           </div>
        </div>
      </div>
    </div>
  );

  const renderNotifications = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
        <div>
          <h4 className="font-bold text-slate-800 text-lg mb-1">Email Notifications</h4>
          <p className="text-slate-500 text-sm">Control which emails you want to receive.</p>
        </div>

        <div className="space-y-4">
           {[
             { title: 'New task assigned', desc: 'Get notified when someone assigns a task to you.' },
             { title: 'Task deadlines', desc: 'Receive reminders 24 hours before a task is due.' },
             { title: 'Activity summaries', desc: 'A weekly digest of your productivity stats.' },
             { title: 'Marketing updates', desc: 'Stay updated on new features and promotions.' }
           ].map((item, i) => (
             <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div>
                   <p className="font-bold text-slate-800 text-sm">{item.title}</p>
                   <p className="text-slate-500 text-xs">{item.desc}</p>
                </div>
                <button className="text-indigo-600">
                   <ToggleOn className="w-8 h-8" />
                </button>
             </div>
           ))}
        </div>
      </div>
    </div>
  );

  const renderDevices = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
        <div>
          <h4 className="font-bold text-slate-800 text-lg mb-1">Active Sessions</h4>
          <p className="text-slate-500 text-sm">Manage your active devices and sessions.</p>
        </div>

        <div className="space-y-4">
           {[
             { icon: Laptop, name: 'MacBook Pro 14"', location: 'New York, USA', time: 'Active now', current: true },
             { icon: PhoneIcon, name: 'iPhone 15 Pro', location: 'New York, USA', time: '2 hours ago', current: false },
             { icon: Laptop, name: 'Windows Desktop', location: 'London, UK', time: 'Yesterday', current: false }
           ].map((item, i) => (
             <div key={i} className={`flex items-center justify-between p-5 rounded-2xl border ${item.current ? 'bg-indigo-50 border-indigo-100' : 'bg-white border-slate-100'}`}>
                <div className="flex items-center gap-4">
                   <div className={`p-3 rounded-xl ${item.current ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
                      <item.icon className="w-5 h-5" />
                   </div>
                   <div>
                      <div className="flex items-center gap-2">
                         <p className="font-bold text-slate-900 text-sm">{item.name}</p>
                         {item.current && <span className="text-[10px] bg-indigo-600 text-white px-2 py-0.5 rounded-full font-bold uppercase tracking-widest">Current</span>}
                      </div>
                      <div className="flex items-center gap-3 mt-1 text-slate-500 text-xs">
                         <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {item.location}</span>
                         <span>• {item.time}</span>
                      </div>
                   </div>
                </div>
                {!item.current && (
                  <button className="text-rose-500 hover:bg-rose-50 p-2 rounded-lg transition-colors">
                     <LogOut className="w-5 h-5" />
                  </button>
                )}
             </div>
           ))}
        </div>
        <button className="w-full py-4 text-rose-600 font-bold text-sm bg-rose-50 hover:bg-rose-100 rounded-2xl transition-all">
           Log out from all other devices
        </button>
      </div>
    </div>
  );

  const tabs = [
    { id: 'profile', label: 'General Profile', icon: User },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'devices', label: 'Devices', icon: Smartphone },
  ];

  return (
    <div className="p-6 lg:p-10 max-w-5xl mx-auto w-full space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2 uppercase">Account Settings</h1>
          <p className="text-slate-500 text-lg font-medium">Personalize your experience and manage your data.</p>
        </div>
        <button 
          onClick={handleSave}
          disabled={updating}
          className="px-8 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black shadow-xl shadow-indigo-200 transition-all flex items-center justify-center gap-3 disabled:opacity-50 active:scale-95"
        >
          {updating ? <Loader2 className="w-5 h-5 animate-spin" /> : success ? <Check className="w-5 h-5" /> : null}
          <span>{success ? 'All Changes Saved' : 'Save All Changes'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Navigation Tabs */}
        <div className="lg:col-span-4 space-y-3">
           {tabs.map((tab) => (
             <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id as SettingsTab)}
                className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl font-bold transition-all text-left ${
                  activeTab === tab.id 
                    ? 'bg-slate-900 text-white shadow-xl translate-x-2' 
                    : 'bg-white text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                }`}
             >
                <tab.icon className={`w-5 h-5 ${activeTab === tab.id ? 'text-indigo-400' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
             </button>
           ))}
           
           <div className="mt-8 p-6 bg-gradient-to-br from-indigo-600 to-violet-700 rounded-3xl text-white shadow-lg relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700"></div>
              <p className="text-indigo-100 text-[10px] font-black uppercase tracking-widest mb-2">Need Help?</p>
              <p className="font-bold text-sm mb-4 leading-relaxed">Our support team is available 24/7 to assist you.</p>
              <button className="w-full py-2.5 bg-white text-indigo-600 rounded-xl text-xs font-black shadow-lg">Contact Support</button>
           </div>
        </div>

        {/* Dynamic Content Area */}
        <div className="lg:col-span-8">
           {activeTab === 'profile' && renderProfile()}
           {activeTab === 'security' && renderSecurity()}
           {activeTab === 'notifications' && renderNotifications()}
           {activeTab === 'devices' && renderDevices()}
        </div>
      </div>
    </div>
  );
}