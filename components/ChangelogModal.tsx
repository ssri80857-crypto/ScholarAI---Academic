import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CHANGELOG } from '../changelog';

interface ChangelogModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ChangelogModal: React.FC<ChangelogModalProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-100"
          >
            <div className="p-8 space-y-6">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">✨</span>
                    <h2 className="text-2xl font-black text-slate-900 tracking-tight">What's New</h2>
                  </div>
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">ScholarAI Updates</p>
                </div>
                <button 
                  onClick={onClose}
                  className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-slate-100 transition-colors"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-8 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                {CHANGELOG.map((entry, idx) => (
                  <div key={entry.version} className="space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 bg-indigo-600 text-white text-[10px] font-black rounded-full">
                        v{entry.version}
                      </span>
                      <span className="text-slate-300 text-xs font-medium">{entry.date}</span>
                      <div className="flex-1 h-px bg-slate-100"></div>
                    </div>
                    <ul className="space-y-3">
                      {entry.changes.map((change, i) => (
                        <li key={i} className="flex items-start gap-3 group">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-400 group-hover:scale-125 transition-transform"></span>
                          <p className="text-slate-600 text-sm leading-relaxed font-medium">{change}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <button
                onClick={onClose}
                className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-500/20"
              >
                Got it, let's explore!
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ChangelogModal;
