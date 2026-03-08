
import React, { useState, useMemo, useEffect } from 'react';
import { SUBJECTS, UNIVERSITY_ONLY_IDS } from '../constants';
import { ContentType, AcademicLevel } from '../types';
import { generateStudyContent } from '../services/geminiService';

interface StudyAssistantProps {
  level: AcademicLevel;
  onSave: (item: { title: string; subject: string; type: ContentType; content: string }) => void;
  silentSave: (item: { title: string; subject: string; type: ContentType; content: string }) => void;
  onSaveFile: (file: { title: string; url: string; type: string }) => void;
  persistedPrompt: string;
  setPersistedPrompt: (val: string) => void;
  persistedResult: string;
  setPersistedResult: (val: string) => void;
  persistedSources: {uri: string, title: string}[];
  setPersistedSources: (val: {uri: string, title: string}[]) => void;
  persistedSubject: string;
  setPersistedSubject: (val: string) => void;
  persistedType: ContentType;
  setPersistedType: (val: ContentType) => void;
}

const StudyAssistant: React.FC<StudyAssistantProps> = ({ 
  onSave, 
  silentSave, 
  onSaveFile,
  level,
  persistedPrompt,
  setPersistedPrompt,
  persistedResult,
  setPersistedResult,
  persistedSources,
  setPersistedSources,
  persistedSubject,
  setPersistedSubject,
  persistedType,
  setPersistedType
}) => {
  const displayedSubjects = useMemo(() => 
    SUBJECTS.filter(s => level === 'university' || !UNIVERSITY_ONLY_IDS.includes(s.id)), 
  [level]);

  const [isLoading, setIsLoading] = useState(false);
  const [title, setTitle] = useState('');
  const [autoSaved, setAutoSaved] = useState(false);

  // Initialize subject if not set
  useEffect(() => {
    if (!persistedSubject && displayedSubjects.length > 0) {
      setPersistedSubject(displayedSubjects[0].name);
    }
  }, [displayedSubjects, persistedSubject, setPersistedSubject]);

  useEffect(() => {
    if (persistedSubject && !displayedSubjects.find(s => s.name === persistedSubject)) {
      setPersistedSubject(displayedSubjects[0].name);
    }
  }, [level, displayedSubjects, persistedSubject, setPersistedSubject]);

  const handleGenerate = async () => {
    if (!persistedPrompt) return;
    setIsLoading(true);
    setPersistedResult('');
    setPersistedSources([]);
    setAutoSaved(false);
    try {
      const response = await generateStudyContent(persistedPrompt, persistedType, persistedSubject, level, (chunk) => {
        setPersistedResult(chunk);
      });
      if (response.sources) setPersistedSources(response.sources);
      
      // Auto-save to library
      const autoTitle = persistedPrompt.slice(0, 30) + (persistedPrompt.length > 30 ? '...' : '');
      silentSave({ 
        title: autoTitle, 
        subject: persistedSubject, 
        type: persistedType, 
        content: response.text 
      });
      setAutoSaved(true);
    } catch (error) {
      alert("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const types: { id: ContentType; label: string; icon: string; desc: string }[] = [
    { id: 'note', label: 'Study Notes', icon: '📝', desc: 'Concise bullet points and definitions' },
    { id: 'summary', label: 'Summary', icon: '📋', desc: 'High-level overview of complex topics' },
    { id: 'explanation', label: 'Deep Explanation', icon: '💡', desc: 'Thorough, detailed walkthrough' },
  ];

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <header className="flex justify-between items-start">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">AI Assistance</h2>
          <p className="text-slate-500 mt-2">Mode: <span className="font-bold uppercase text-xs">{level}</span> • Live Research Enabled</p>
        </div>
        <div className="bg-emerald-50 border border-emerald-100 px-4 py-2 rounded-xl flex items-center gap-2">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </span>
          <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest">Live Search Active</span>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Subject</label>
              <select 
                value={persistedSubject}
                onChange={(e) => setPersistedSubject(e.target.value)}
                className={`w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 ${level === 'university' ? 'focus:ring-indigo-500' : 'focus:ring-blue-500'}`}
              >
                {displayedSubjects.map(s => <option key={s.id} value={s.name}>{s.icon} {s.name}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Learning Format</label>
              <div className="space-y-2">
                {types.map(t => (
                  <button
                    key={t.id}
                    onClick={() => setPersistedType(t.id)}
                    className={`w-full flex items-start gap-3 p-3 rounded-xl border transition-all text-left ${
                      persistedType === t.id 
                        ? (level === 'university' ? 'border-indigo-200 bg-indigo-50 text-indigo-700' : 'border-blue-200 bg-blue-50 text-blue-700')
                        : 'border-slate-100 hover:border-slate-200 text-slate-600'
                    }`}
                  >
                    <span className="text-xl mt-0.5">{t.icon}</span>
                    <div>
                      <p className="font-bold text-sm">{t.label}</p>
                      <p className="text-xs opacity-70 leading-relaxed">{t.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Topic or Content</label>
              <textarea 
                value={persistedPrompt}
                onChange={(e) => setPersistedPrompt(e.target.value)}
                placeholder={level === 'university' ? "Paste textbook chapters or ask for the latest research on a topic..." : "Paste your school notes or ask about a specific chapter..."}
                className={`w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 ${level === 'university' ? 'focus:ring-indigo-500' : 'focus:ring-blue-500'} min-h-[200px] resize-none text-sm`}
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={isLoading || !persistedPrompt}
              className={`w-full py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${
                isLoading || !persistedPrompt 
                  ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                  : (level === 'university' ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-500/20' : 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-500/20')
              }`}
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Searching & Analyzing...
                </>
              ) : (
                <>✨ Generate {level} Insights</>
              )}
            </button>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm h-full flex flex-col min-h-[500px]">
            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 rounded-t-2xl">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Real-Time Analysis Terminal</span>
                {autoSaved && (
                  <span className="bg-emerald-100 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 animate-in fade-in zoom-in duration-300">
                    <span className="w-1 h-1 bg-emerald-500 rounded-full"></span>
                    Auto-saved to Library
                  </span>
                )}
              </div>
              {persistedResult && !isLoading && (
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Document Title" 
                    className="text-xs border border-slate-200 rounded-lg px-3 py-1 outline-none"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                  <button 
                    onClick={() => {
                      if(!title) { alert("Please provide a title"); return; }
                      onSave({ title, subject: persistedSubject, type: persistedType, content: persistedResult });
                      setPersistedResult('');
                      setTitle('');
                      setPersistedPrompt('');
                      setPersistedSources([]);
                    }}
                    className="bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold px-4 py-1.5 rounded-lg transition-colors"
                  >
                    Save to Library
                  </button>
                  <button 
                    onClick={() => {
                      const downloadTitle = title || (persistedPrompt.slice(0, 20) + '...');
                      onSaveFile({ title: downloadTitle, content: persistedResult, type: 'document' });
                    }}
                    className="bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold px-4 py-1.5 rounded-lg transition-colors flex items-center gap-2"
                  >
                    <span>⬇️</span> Download
                  </button>
                </div>
              )}
            </div>
            <div className="flex-1 p-8 overflow-y-auto">
              {persistedResult ? (
                <div className="space-y-6">
                  <div className="markdown-content text-slate-800 whitespace-pre-wrap">
                    {persistedResult}
                  </div>
                  {persistedSources.length > 0 && (
                    <div className="mt-8 pt-8 border-t border-slate-100">
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Verified Sources & Further Reading</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {persistedSources.map((source, idx) => (
                          <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl hover:bg-blue-50 transition-colors border border-transparent hover:border-blue-100 group">
                            <a 
                              href={source.uri} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="flex items-center gap-3 flex-1 overflow-hidden"
                            >
                              <span className="text-blue-500 text-lg">🔗</span>
                              <div className="overflow-hidden">
                                <p className="text-xs font-bold text-slate-700 truncate group-hover:text-blue-700">{source.title}</p>
                                <p className="text-[10px] text-slate-400 truncate">{source.uri}</p>
                              </div>
                            </a>
                            <button 
                              onClick={() => onSaveFile({ title: source.title, url: source.uri, type: 'link' })}
                              className="ml-2 p-2 bg-white rounded-lg border border-slate-200 text-xs hover:bg-indigo-600 hover:text-white transition-all shadow-sm"
                              title="Save to Saved Files"
                            >
                              📥
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center p-12 space-y-4">
                  <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-3xl opacity-50 grayscale">
                    🔮
                  </div>
                  <div className="max-w-xs">
                    <p className="font-semibold text-slate-400">Ready for {level} analysis.</p>
                    <p className="text-sm text-slate-300 mt-1">Our AI will use real-time Google Search to provide the most current information available.</p>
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

export default StudyAssistant;
