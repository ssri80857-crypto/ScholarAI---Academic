
import React, { useState } from 'react';
import { motion } from 'motion/react';

const Feedback: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send to an API
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="min-h-[60vh] flex flex-col items-center justify-center text-center space-y-6"
      >
        <div className="w-24 h-24 bg-emerald-100 rounded-[2.5rem] flex items-center justify-center text-5xl shadow-xl shadow-emerald-500/10">
          ✨
        </div>
        <div className="space-y-2">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Thank You!</h2>
          <p className="text-slate-500 font-medium max-w-md">
            Your feedback helps us make ScholarAI better for students everywhere. We've received your message!
          </p>
        </div>
        <button 
          onClick={() => setSubmitted(false)}
          className="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-500/20 hover:bg-indigo-700 transition-all"
        >
          Send More Feedback
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto space-y-8"
    >
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Share Your Thoughts</h2>
        <p className="text-slate-500 font-medium">How can we improve your academic journey?</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 space-y-8">
        <div className="space-y-4">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Overall Experience</label>
          <div className="flex justify-between gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                className={`flex-1 py-4 rounded-2xl text-2xl transition-all ${rating >= star ? 'bg-indigo-50 border-indigo-200 border-2' : 'bg-slate-50 border border-slate-100 grayscale opacity-50'}`}
              >
                {['😢', '😕', '😐', '🙂', '🤩'][star - 1]}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Your Message</label>
          <textarea 
            required
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Tell us what you love or what we could do better..."
            className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-5 outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-slate-800 min-h-[150px] resize-none"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-bold shadow-xl shadow-indigo-500/20 hover:bg-indigo-700 transition-all flex items-center justify-center gap-3"
        >
          <span>🚀</span> Send Feedback
        </button>

        <p className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-widest">
          Directly reviewed by our academic team
        </p>
      </form>
    </motion.div>
  );
};

export default Feedback;
