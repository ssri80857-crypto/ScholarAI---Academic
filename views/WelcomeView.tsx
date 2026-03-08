
import React from 'react';
import { motion } from 'motion/react';

interface WelcomeViewProps {
  onAuth: (isLogin: boolean) => void;
  onGuest: () => void;
  guestTimeRemaining: number;
}

const WelcomeView: React.FC<WelcomeViewProps> = ({ onAuth, onGuest, guestTimeRemaining }) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center py-16 px-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl w-full space-y-12"
      >
        {/* Header Section */}
        <div className="text-center space-y-6">
          <div className="flex justify-center">
            <motion.div 
              initial={{ scale: 0.5, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              className="w-20 h-20 bg-indigo-600 rounded-3xl flex items-center justify-center text-4xl shadow-2xl shadow-indigo-500/40"
            >
              🎓
            </motion.div>
          </div>
          
          <div className="space-y-4">
            <h1 className="text-6xl font-black text-slate-900 tracking-tight">
              Scholar<span className="text-indigo-600">AI</span>
            </h1>
            <div className="flex justify-center">
              <span className="bg-emerald-100 text-emerald-700 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest border border-emerald-200">
                100% Free academic tool
              </span>
            </div>
            <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/50 text-left relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-5 text-8xl pointer-events-none">✍️</div>
              <h2 className="text-xl font-bold text-slate-800 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 bg-indigo-500 rounded-full"></span>
                Real-Time Academic Intelligence
              </h2>
              <p className="text-slate-600 leading-relaxed font-medium">
                Welcome to ScholarAI. Unlike static tools, our platform is connected to the live web. Every note, explanation, and project plan is generated using real-time Google Search, ensuring you have access to the absolute latest research, current events, and academic breakthroughs as they happen.
              </p>
            </div>
          </div>
        </div>

        {/* Sections Breakdown */}
        <div className="space-y-6">
          <h3 className="text-center text-xs font-bold text-slate-400 uppercase tracking-[0.3em]">Explore the Command Center</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { 
                icon: '🗒️', 
                title: 'Quick Notes', 
                desc: 'Instantly generate structured study notes on any topic. Perfect for quick revisions and grasping core concepts without the fluff.' 
              },
              { 
                icon: '✨', 
                title: 'AI Assistance', 
                desc: 'Your 24/7 academic tutor. Ask complex questions, summarize long texts, or get step-by-step explanations for difficult problems.' 
              },
              { 
                icon: '📝', 
                title: 'Exam Creator', 
                desc: 'Generate custom question papers with marking schemes. Test your knowledge with realistic assessments tailored to your level.' 
              },
              { 
                icon: '🏗️', 
                title: 'Project Helper', 
                desc: 'Turn a simple topic into a full project framework. Get structured plans, research directions, and academic outlines in seconds.' 
              },
              { 
                icon: '📁', 
                title: 'Library', 
                desc: 'Everything you generate is automatically saved here. Access your personalized knowledge base from any device, anytime.' 
              },
              { 
                icon: '⚖️', 
                title: 'Level Toggle', 
                desc: 'Switch between School and University modes to adjust the depth, complexity, and tone of the AI-generated content.' 
              }
            ].map((feature: any, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + (i * 0.1) }}
                className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group"
              >
                <div className="flex gap-4">
                  <div className="text-3xl w-14 h-14 rounded-2xl flex items-center justify-center transition-colors bg-slate-50 group-hover:bg-indigo-50">
                    {feature.icon}
                  </div>
                  <div className="flex-1 space-y-1">
                    <h4 className="font-bold text-slate-800">{feature.title}</h4>
                    <p className="text-sm text-slate-500 leading-snug">{feature.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center pt-8 space-y-8">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onAuth(true)}
              className="w-full sm:w-auto bg-indigo-600 text-white px-10 py-5 rounded-[2rem] font-bold text-lg shadow-2xl shadow-indigo-500/40 hover:bg-indigo-700 transition-all"
            >
              Sign In
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onAuth(false)}
              className="w-full sm:w-auto bg-white text-indigo-600 border-2 border-indigo-600 px-10 py-5 rounded-[2rem] font-bold text-lg hover:bg-indigo-50 transition-all"
            >
              Create Account
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onGuest}
              className="w-full sm:w-auto bg-slate-800 text-white px-10 py-5 rounded-[2rem] font-bold text-lg shadow-xl shadow-slate-900/20 hover:bg-slate-900 transition-all flex flex-col items-center justify-center leading-tight"
            >
              <span>Continue as Guest</span>
              <span className="text-[10px] opacity-60 font-medium uppercase tracking-widest mt-1">
                {guestTimeRemaining > 0 ? `${formatTime(guestTimeRemaining)} Remaining Today` : 'Time Exhausted'}
              </span>
            </motion.button>
          </div>
          
          <div className="flex items-center justify-center gap-8 text-slate-400">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
              <span className="text-xs font-bold uppercase tracking-widest">Cloud Sync Active</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
              <span className="text-xs font-bold uppercase tracking-widest">Gemini 1.5 Pro</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default WelcomeView;
