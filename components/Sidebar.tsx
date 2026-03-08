
import React from 'react';
import { AppRoute } from '../types';
import { APP_NAME } from '../constants';

interface SidebarProps {
  currentRoute: AppRoute;
  setRoute: (route: AppRoute) => void;
  onLogout: () => void;
  userEmail: string;
  isGuest: boolean;
  guestTimeRemaining: number;
}

const Sidebar: React.FC<SidebarProps> = ({ currentRoute, setRoute, onLogout, userEmail, isGuest, guestTimeRemaining }) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const navItems = [
    { id: AppRoute.DASHBOARD, label: 'Dashboard', icon: '🏠' },
    { id: AppRoute.CONCEPT_NOTES, label: 'Quick Notes', icon: '🗒️' },
    { id: AppRoute.STUDY_ASSISTANT, label: 'AI Assistance', icon: '✨' },
    { id: AppRoute.QUESTION_GENERATOR, label: 'Exam Creator', icon: '📝' },
    { id: AppRoute.PROJECT_PLANNER, label: 'Project Helper', icon: '🏗️' },
    { id: AppRoute.LIBRARY, label: 'Library', icon: '📁' },
    { id: AppRoute.SAVE_FILES, label: 'Save Files', icon: '📂' },
    { id: AppRoute.SETTINGS, label: 'Settings', icon: '⚙️' },
    { id: AppRoute.FEEDBACK, label: 'Feedback', icon: '💬' },
  ];

  return (
    <div className="w-64 bg-white h-full border-r border-slate-200 flex flex-col fixed left-0 top-0">
      <div className="p-6 border-b border-slate-100">
        <h1 className="text-2xl font-bold text-blue-600 flex items-center gap-2">
          <span>🎓</span> {APP_NAME}
        </h1>
      </div>
      
      <nav className="flex-1 p-4 space-y-2 mt-4">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setRoute(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all ${
              currentRoute === item.id 
                ? 'bg-blue-50 text-blue-700 font-semibold' 
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100 space-y-4">
        <div className="px-4 py-2">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">
            {isGuest ? 'Session Status' : 'Logged in as'}
          </p>
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold truncate text-slate-600">
              {userEmail}
            </p>
            {isGuest && (
              <span className="bg-amber-100 text-amber-700 text-[10px] font-black px-2 py-0.5 rounded-full animate-pulse">
                {formatTime(guestTimeRemaining)}
              </span>
            )}
          </div>
        </div>
        <button 
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left text-red-500 hover:bg-red-50 transition-all font-medium"
        >
          <span className="text-xl">🚪</span>
          {isGuest ? 'End Guest Session' : 'Logout'}
        </button>
        <div className={`p-4 rounded-2xl text-white shadow-lg shadow-blue-500/10 ${isGuest ? 'bg-slate-800' : 'bg-gradient-to-br from-blue-500 to-indigo-600'}`}>
          <p className="text-xs font-medium opacity-80 uppercase tracking-wider mb-1">Scholar Status</p>
          <p className="font-semibold">{isGuest ? 'Guest Access' : 'Master AI Active'}</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
