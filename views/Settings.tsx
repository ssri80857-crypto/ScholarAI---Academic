
import React from 'react';
import { motion } from 'motion/react';
import { AcademicLevel } from '../types';

interface SettingsProps {
  academicLevel: AcademicLevel;
  setAcademicLevel: (level: AcademicLevel) => void;
  userEmail: string;
  onLogout: () => void;
  onSwitchAccount: () => void;
  onSignOut: () => void;
  isGuest: boolean;
}

const Settings: React.FC<SettingsProps> = ({ 
  academicLevel, 
  setAcademicLevel, 
  userEmail, 
  onLogout, 
  onSwitchAccount,
  onSignOut,
  isGuest 
}) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div className="space-y-2">
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Settings</h2>
        <p className="text-slate-500 font-medium">{isGuest ? 'Guest session settings' : 'Manage your account and app preferences'}</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {/* Auth & Account Section */}
        <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm space-y-6">
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl ${isGuest ? 'bg-amber-50' : 'bg-indigo-50'}`}>
              {isGuest ? '⏳' : '👤'}
            </div>
            <div>
              <h3 className="font-bold text-slate-800">{isGuest ? 'Guest Access' : 'Account Information'}</h3>
              <p className="text-sm text-slate-500">{isGuest ? 'Your session is temporary' : 'Manage your identity and session'}</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Current User</p>
              <p className="font-semibold text-slate-700">{userEmail}</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Account Type</p>
              <p className={`font-semibold ${isGuest ? 'text-amber-600' : 'text-indigo-600'}`}>
                {isGuest ? 'Temporary Guest' : 'Verified Scholar'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            {isGuest ? (
              <>
                <button 
                  onClick={onSwitchAccount}
                  className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold text-sm hover:bg-indigo-700 transition-all flex items-center gap-2 shadow-lg shadow-indigo-500/20"
                >
                  <span>✨</span> Login or Create Account
                </button>
                <button 
                  onClick={onLogout}
                  className="px-6 py-3 bg-slate-100 text-slate-600 rounded-xl font-bold text-sm hover:bg-slate-200 transition-all flex items-center gap-2"
                >
                  <span>🚪</span> End Guest Session
                </button>
              </>
            ) : (
              <>
                <button 
                  onClick={onLogout}
                  className="px-6 py-3 bg-red-50 text-red-600 rounded-xl font-bold text-sm hover:bg-red-100 transition-all flex items-center gap-2"
                >
                  <span>🚪</span> Logout
                </button>
                <button 
                  onClick={onSwitchAccount}
                  className="px-6 py-3 bg-slate-100 text-slate-600 rounded-xl font-bold text-sm hover:bg-slate-200 transition-all flex items-center gap-2"
                >
                  <span>🔄</span> Switch Account
                </button>
                <button 
                  onClick={onSignOut}
                  className="px-6 py-3 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-slate-800 transition-all flex items-center gap-2"
                >
                  <span>👋</span> Sign Out Everywhere
                </button>
              </>
            )}
          </div>
        </div>

        {/* Preferences Section */}
        <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-2xl">⚙️</div>
            <div>
              <h3 className="font-bold text-slate-800">App Preferences</h3>
              <p className="text-sm text-slate-500">Customize your academic experience</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <div>
                <p className="font-bold text-slate-700">Academic Level</p>
                <p className="text-xs text-slate-500">Adjust content depth and complexity</p>
              </div>
              <div className="flex p-1 bg-white rounded-xl border border-slate-200 shadow-sm">
                <button 
                  onClick={() => setAcademicLevel('school')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${academicLevel === 'school' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  School
                </button>
                <button 
                  onClick={() => setAcademicLevel('university')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${academicLevel === 'university' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  University
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button 
                onClick={() => (window as any).setAppRoute?.('library')}
                className="flex items-center justify-between p-5 bg-indigo-50/50 border border-indigo-100 rounded-2xl hover:bg-indigo-50 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">📁</span>
                  <div className="text-left">
                    <p className="font-bold text-slate-800">Personal Vault</p>
                    <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest">Saved Items</p>
                  </div>
                </div>
                <span className="text-indigo-400 group-hover:translate-x-1 transition-transform">→</span>
              </button>

              <button 
                onClick={() => (window as any).setAppRoute?.('save-files')}
                className="flex items-center justify-between p-5 bg-blue-50/50 border border-blue-100 rounded-2xl hover:bg-blue-50 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">📂</span>
                  <div className="text-left">
                    <p className="font-bold text-slate-800">Saved Files</p>
                    <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest">Downloads</p>
                  </div>
                </div>
                <span className="text-blue-400 group-hover:translate-x-1 transition-transform">→</span>
              </button>

              <button 
                onClick={() => (window as any).setAppRoute?.('feedback')}
                className="flex items-center justify-between p-5 bg-emerald-50/50 border border-emerald-100 rounded-2xl hover:bg-emerald-50 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">💬</span>
                  <div className="text-left">
                    <p className="font-bold text-slate-800">Send Feedback</p>
                    <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest">Report Problems</p>
                  </div>
                </div>
                <span className="text-emerald-400 group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </div>
          </div>
        </div>

        {/* Security Section (Hidden for Guest) */}
        {!isGuest && (
          <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-2xl">🔒</div>
              <div>
                <h3 className="font-bold text-slate-800">Security</h3>
                <p className="text-sm text-slate-500">Manage your password and security</p>
              </div>
            </div>
            <button className="px-6 py-3 bg-slate-100 text-slate-600 rounded-xl font-bold text-sm hover:bg-slate-200 transition-all">
              Change Password
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Settings;
