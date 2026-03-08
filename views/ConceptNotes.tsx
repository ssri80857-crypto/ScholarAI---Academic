
import React, { useState, useMemo, useEffect } from 'react';
import { SUBJECTS, UNIVERSITY_ONLY_IDS } from '../constants';
import { AcademicLevel } from '../types';
import { generateStudyContent } from '../services/geminiService';

interface ConceptNotesProps {
  level: AcademicLevel;
  onSave: (item: { title: string; subject: string; type: 'concept-note'; content: string }) => void;
  silentSave: (item: { title: string; subject: string; type: 'concept-note'; content: string }) => void;
  onSaveFile: (file: { title: string; content: string; type: string }) => void;
}

const ConceptNotes: React.FC<ConceptNotesProps> = ({ onSave, silentSave, onSaveFile, level }) => {
  const displayedSubjects = useMemo(() => 
    SUBJECTS.filter(s => level === 'university' || !UNIVERSITY_ONLY_IDS.includes(s.id)), 
  [level]);

  const [topic, setTopic] = useState('');
  const [subject, setSubject] = useState(displayedSubjects[0].name);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState('');
  const [sources, setSources] = useState<{uri: string, title: string}[]>([]);
  const [title, setTitle] = useState('');
  const [autoSaved, setAutoSaved] = useState(false);

  useEffect(() => {
    if (!displayedSubjects.find(s => s.name === subject)) {
      setSubject(displayedSubjects[0].name);
    }
  }, [level, displayedSubjects, subject]);

  const handleGenerate = async () => {
    if (!topic) return;
    setIsLoading(true);
    setResult('');
    setSources([]);
    setAutoSaved(false);
    try {
      const response = await generateStudyContent(topic, 'concept-note', subject, level, (chunk) => {
        setResult(chunk);
      });
      if (response.sources) setSources(response.sources);

      // Auto-save to library
      silentSave({ 
        title: topic, 
        subject, 
        type: 'concept-note', 
        content: response.text 
      });
      setAutoSaved(true);
    } catch (error) {
      alert("Error generating notes. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-left-4 duration-500">
      <header>
        <h2 className="text-3xl font-bold text-slate-800">Quick Recall Notes</h2>
        <p className="text-slate-500 mt-2">Generate high-density, research-backed notes for rapid learning.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">🗒️</span>
              <h3 className="font-bold text-slate-700">Note Parameters</h3>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Subject</label>
              <select 
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className={`w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 ${level === 'university' ? 'focus:ring-indigo-500' : 'focus:ring-blue-500'}`}
              >
                {displayedSubjects.map(s => <option key={s.id} value={s.name}>{s.icon} {s.name}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Core Topic</label>
              <input 
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Enter specific topic..."
                className={`w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 ${level === 'university' ? 'focus:ring-indigo-500' : 'focus:ring-blue-500'}`}
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={isLoading || !topic}
              className={`w-full py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 text-white ${
                isLoading || !topic 
                  ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                  : (level === 'university' ? 'bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-500/20' : 'bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-500/20')
              }`}
            >
              {isLoading ? 'Researching Latest Trends...' : '⚡ Generate Short Notes'}
            </button>
          </div>
          
          <div className="bg-indigo-50 p-5 rounded-2xl border border-indigo-100">
             <h4 className="font-bold text-indigo-900 text-sm mb-2">Verified Research</h4>
             <p className="text-xs text-indigo-700 leading-relaxed">
               Every generated note is checked against current academic publications via Google Search.
             </p>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className={`rounded-2xl border border-slate-100 shadow-sm h-full flex flex-col min-h-[600px] ${level === 'university' ? 'bg-indigo-50/10' : 'bg-yellow-50/30'}`}>
            <div className="p-4 border-b border-slate-200/50 flex justify-between items-center bg-white/50 backdrop-blur rounded-t-2xl">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Notebook View</span>
                {autoSaved && (
                  <span className="bg-emerald-100 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 animate-in fade-in zoom-in duration-300">
                    <span className="w-1 h-1 bg-emerald-500 rounded-full"></span>
                    Auto-saved
                  </span>
                )}
              </div>
              {result && !isLoading && (
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Note Title" 
                    className="text-xs border border-slate-200 rounded-lg px-3 py-1.5 outline-none w-48 shadow-sm"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                  <button 
                    onClick={() => {
                      if(!title) { alert("Please provide a title"); return; }
                      onSave({ title, subject, type: 'concept-note', content: result });
                      setResult('');
                      setTitle('');
                      setTopic('');
                      setSources([]);
                    }}
                    className="bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold px-4 py-1.5 rounded-lg transition-colors shadow-sm"
                  >
                    Save Notes
                  </button>
                  <button 
                    onClick={() => {
                      const downloadTitle = title || topic || 'Quick Note';
                      onSaveFile({ title: downloadTitle, content: result, type: 'note' });
                    }}
                    className="bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold px-4 py-1.5 rounded-lg transition-colors shadow-sm flex items-center gap-2"
                  >
                    <span>⬇️</span> Download
                  </button>
                </div>
              )}
            </div>
            <div className="flex-1 p-10 overflow-y-auto font-sans">
              {result ? (
                <div className="space-y-8">
                  <div className="markdown-content text-slate-800 whitespace-pre-wrap max-w-none">
                    {result}
                  </div>
                  {sources.length > 0 && (
                    <div className="pt-8 border-t border-slate-200/50">
                      <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Sources Found via Google Search</h4>
                      <ul className="space-y-2">
                        {sources.map((s, i) => (
                          <li key={i}>
                            <a href={s.uri} target="_blank" rel="noreferrer" className="text-xs text-blue-600 hover:underline flex items-center gap-2">
                              <span>🔗</span> {s.title}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center p-12 space-y-4 opacity-40">
                  <div className="text-6xl">📓</div>
                  <div className="max-w-xs">
                    <p className="font-semibold text-slate-400">Blank Page</p>
                    <p className="text-sm text-slate-300 mt-1">Ready to capture current academic insights.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConceptNotes;
