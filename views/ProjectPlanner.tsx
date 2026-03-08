
import React, { useState, useMemo, useEffect } from 'react';
import { SUBJECTS, UNIVERSITY_ONLY_IDS } from '../constants';
import { AcademicLevel } from '../types';
import { generateStudyContent } from '../services/geminiService';

interface ProjectPlannerProps {
  level: AcademicLevel;
  onSave: (item: { title: string; subject: string; type: 'project'; content: string }) => void;
  silentSave: (item: { title: string; subject: string; type: 'project'; content: string }) => void;
  onSaveFile: (file: { title: string; content: string; type: string }) => void;
}

const ProjectPlanner: React.FC<ProjectPlannerProps> = ({ onSave, silentSave, onSaveFile, level }) => {
  const displayedSubjects = useMemo(() => 
    SUBJECTS.filter(s => level === 'university' || !UNIVERSITY_ONLY_IDS.includes(s.id)), 
  [level]);

  const [topic, setTopic] = useState('');
  const [subject, setSubject] = useState(displayedSubjects[0].name);
  const [requirements, setRequirements] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [plan, setPlan] = useState('');
  const [autoSaved, setAutoSaved] = useState(false);

  useEffect(() => {
    if (!displayedSubjects.find(s => s.name === subject)) {
      setSubject(displayedSubjects[0].name);
    }
  }, [level, displayedSubjects, subject]);

  const handleGenerate = async () => {
    if (!topic) return;
    setIsLoading(true);
    setAutoSaved(false);
    const fullContext = `Project Topic: ${topic}\nRequirements: ${requirements}`;
    try {
      const response = await generateStudyContent(fullContext, 'project', subject, level, (chunk) => setPlan(chunk));
      
      // Auto-save to library
      silentSave({ 
        title: topic, 
        subject, 
        type: 'project', 
        content: response.text 
      });
      setAutoSaved(true);
    } catch (e) {
      alert("Failed to plan project.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
      <header>
        <h2 className="text-3xl font-bold text-slate-800">{level === 'university' ? 'Academic Project Blueprint' : 'School Project Helper'}</h2>
        <p className="text-slate-500 mt-2">{level === 'university' ? 'Deep research frameworks and formal methodologies.' : 'Easy to follow project milestones and homework structure.'}</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6 h-fit">
          <div className="flex items-center gap-4 mb-4">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl ${level === 'university' ? 'bg-indigo-100 text-indigo-600' : 'bg-blue-100 text-blue-600'}`}>
              🏗️
            </div>
            <div>
              <h3 className="font-bold text-slate-800">Brief Configuration</h3>
              <p className="text-sm text-slate-500">Define your {level} level objectives.</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Academic Department</label>
              <select 
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3"
              >
                {displayedSubjects.map(s => <option key={s.id} value={s.name}>{s.icon} {s.name}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Project / Thesis Title</label>
              <input 
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder={level === 'university' ? "e.g., Comparative Analysis of Quantum Computing Architectures" : "e.g., How Solar Panels Work"}
                className={`w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 ${level === 'university' ? 'focus:ring-indigo-500' : 'focus:ring-blue-500'}`}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Rubric & Specific Requirements</label>
              <textarea 
                value={requirements}
                onChange={(e) => setRequirements(e.target.value)}
                placeholder={level === 'university' ? "Enter literature review requirements, word counts, and formatting style (APA, MLA, etc)..." : "List your teacher's instructions or project goals..."}
                className={`w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 ${level === 'university' ? 'focus:ring-indigo-500' : 'focus:ring-blue-500'} min-h-[150px] resize-none`}
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={isLoading || !topic}
              className={`w-full py-4 rounded-xl font-bold transition-all shadow-lg text-white ${
                isLoading || !topic 
                  ? 'bg-slate-100 text-slate-400 shadow-none' 
                  : (level === 'university' ? 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-500/20' : 'bg-blue-600 hover:bg-blue-700 shadow-blue-500/20')
              }`}
            >
              {isLoading ? 'Processing Blueprint...' : `🚀 Create ${level} Roadmap`}
            </button>
          </div>
        </div>

        <div className="space-y-6">
          <div className={`${level === 'university' ? 'bg-slate-900 border-indigo-500/30' : 'bg-slate-800 border-blue-500/30'} rounded-3xl p-8 min-h-[500px] text-slate-300 relative overflow-hidden border-2`}>
            <div className="absolute top-0 right-0 p-4 flex gap-2">
               {plan && !isLoading && (
                 <>
                   <button 
                    onClick={() => {
                      onSave({ title: topic, subject, type: 'project', content: plan });
                      setPlan('');
                      setTopic('');
                      setRequirements('');
                    }}
                    className="bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all border border-white/10"
                   >
                     Save to Library
                   </button>
                   <button 
                    onClick={() => {
                      onSaveFile({ title: topic || 'Project Plan', content: plan, type: 'project' });
                    }}
                    className="bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all border border-white/10 flex items-center gap-2"
                   >
                     <span>⬇️</span> Download
                   </button>
                 </>
               )}
            </div>
            
            <div className={`text-xs font-mono mb-8 uppercase tracking-widest border-b border-white/10 pb-4 flex items-center justify-between ${level === 'university' ? 'text-indigo-400' : 'text-blue-400'}`}>
              <span>ScholarAI Planner Engine :: {level.toUpperCase()}</span>
              {autoSaved && (
                <span className="bg-white/10 text-white text-[10px] px-2 py-0.5 rounded-full border border-white/10 animate-pulse">
                  Auto-saved
                </span>
              )}
            </div>

            {plan ? (
              <div className="markdown-content prose prose-invert max-w-none whitespace-pre-wrap">
                {plan}
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center py-20">
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center text-3xl mb-4 grayscale opacity-30">
                  ⚡
                </div>
                <p className="text-slate-500 italic max-w-xs">Define your project details on the left to generate an academic execution strategy.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectPlanner;
