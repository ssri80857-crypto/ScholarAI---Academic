
import React, { useState, useMemo, useEffect } from 'react';
import { SUBJECTS, UNIVERSITY_ONLY_IDS } from '../constants';
import { AcademicLevel } from '../types';
import { generateStudyContent } from '../services/geminiService';

interface QuestionGeneratorProps {
  level: AcademicLevel;
  onSave: (item: { title: string; subject: string; type: 'question-paper'; content: string }) => void;
  silentSave: (item: { title: string; subject: string; type: 'question-paper'; content: string }) => void;
  onSaveFile: (file: { title: string; content: string; type: string }) => void;
}

const QuestionGenerator: React.FC<QuestionGeneratorProps> = ({ onSave, silentSave, onSaveFile, level }) => {
  const displayedSubjects = useMemo(() => 
    SUBJECTS.filter(s => level === 'university' || !UNIVERSITY_ONLY_IDS.includes(s.id)), 
  [level]);

  const [topic, setTopic] = useState('');
  const [subject, setSubject] = useState(displayedSubjects[0].name);
  const [marks, setMarks] = useState('100');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState('');
  const [title, setTitle] = useState('');
  const [autoSaved, setAutoSaved] = useState(false);

  useEffect(() => {
    if (!displayedSubjects.find(s => s.name === subject)) {
      setSubject(displayedSubjects[0].name);
    }
  }, [level, displayedSubjects, subject]);

  const handleGenerate = async () => {
    if (!topic || !marks) return;
    setIsLoading(true);
    setResult('');
    setAutoSaved(false);
    const prompt = `Topic: ${topic}\nTotal Marks: ${marks}\nPlease generate a structured question paper for this topic suitable for ${level} level students.`;
    try {
      const response = await generateStudyContent(prompt, 'question-paper', subject, level, (chunk) => {
        setResult(chunk);
      });

      // Auto-save to library
      silentSave({ 
        title: topic, 
        subject, 
        type: 'question-paper', 
        content: response.text 
      });
      setAutoSaved(true);
    } catch (error) {
      alert("Failed to generate question paper. Check your API key or connection.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <header>
        <h2 className="text-3xl font-bold text-slate-800">Exam Creator</h2>
        <p className="text-slate-500 mt-2">Generate custom {level} level assessment papers in seconds.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">📝</span>
              <h3 className="font-bold text-slate-700">Paper Settings</h3>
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
              <label className="block text-sm font-semibold text-slate-700 mb-2">Topic or Chapter</label>
              <input 
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g. Thermodynamics, Shakespeare, Algebra..."
                className={`w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 ${level === 'university' ? 'focus:ring-indigo-500' : 'focus:ring-blue-500'}`}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Total Marks</label>
              <input 
                type="number"
                value={marks}
                onChange={(e) => setMarks(e.target.value)}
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
              {isLoading ? 'Creating Exam...' : '✨ Generate Paper'}
            </button>
          </div>
          
          <div className="bg-amber-50 p-4 rounded-2xl border border-amber-100 flex gap-3">
             <span className="text-xl">💡</span>
             <p className="text-xs text-amber-800 leading-relaxed font-medium">
               The AI will automatically distribute marks across MCQs, short answers, and long questions based on the {level} level curriculum.
             </p>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm h-full flex flex-col min-h-[500px]">
            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 rounded-t-2xl">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Question Paper Preview</span>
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
                    placeholder="Document Title" 
                    className="text-xs border border-slate-200 rounded-lg px-3 py-1 outline-none w-40"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                  <button 
                    onClick={() => {
                      if(!title) { alert("Please provide a title"); return; }
                      onSave({ title, subject, type: 'question-paper', content: result });
                      setResult('');
                      setTitle('');
                      setTopic('');
                    }}
                    className="bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold px-4 py-1.5 rounded-lg transition-colors"
                  >
                    Save Paper
                  </button>
                  <button 
                    onClick={() => {
                      const downloadTitle = title || topic || 'Question Paper';
                      onSaveFile({ title: downloadTitle, content: result, type: 'exam' });
                    }}
                    className="bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold px-4 py-1.5 rounded-lg transition-colors flex items-center gap-2"
                  >
                    <span>⬇️</span> Download
                  </button>
                </div>
              )}
            </div>
            <div className="flex-1 p-8 overflow-y-auto">
              {result ? (
                <div className="markdown-content text-slate-800 whitespace-pre-wrap font-serif">
                  {result}
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center p-12 space-y-4">
                  <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-3xl opacity-50">
                    🖨️
                  </div>
                  <div className="max-w-xs">
                    <p className="font-semibold text-slate-400">Question paper layout will appear here.</p>
                    <p className="text-sm text-slate-300 mt-1">Specify your topic and total marks to begin.</p>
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

export default QuestionGenerator;
