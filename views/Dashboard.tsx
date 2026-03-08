
import React from 'react';
import { AppRoute, SavedItem, AcademicLevel } from '../types';
import { SUBJECTS, UNIVERSITY_ONLY_IDS } from '../constants';
import SubjectCard from '../components/SubjectCard';

interface DashboardProps {
  setRoute: (route: AppRoute) => void;
  savedCount: number;
  recentItems: SavedItem[];
  academicLevel: AcademicLevel;
  onSaveFile: (file: { title: string; content: string; type: string }) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ setRoute, savedCount, recentItems, academicLevel, onSaveFile }) => {
  const levelAccent = academicLevel === 'university' ? 'text-indigo-600' : 'text-blue-600';
  const levelIcon = academicLevel === 'university' ? '🏛️' : '🏫';

  const displayedSubjects = SUBJECTS.filter(s => {
    if (academicLevel === 'school') {
      return !UNIVERSITY_ONLY_IDS.includes(s.id);
    }
    return true;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">
            {academicLevel === 'university' ? 'Academic Hub' : 'School Dashboard'}
          </h2>
          <p className="text-slate-500 mt-2">
            Explore {academicLevel} level concepts with your AI tutor. Powered by real-time research.
          </p>
        </div>
        <div className="bg-white px-6 py-3 rounded-2xl border border-slate-100 flex items-center gap-4 shadow-sm">
          <div className="text-right">
            <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Knowledge Base</p>
            <p className={`text-xl font-bold ${levelAccent}`}>{savedCount}</p>
          </div>
          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${academicLevel === 'university' ? 'bg-indigo-50 text-indigo-600' : 'bg-blue-50 text-blue-600'}`}>
            {levelIcon}
          </div>
        </div>
      </header>

      <section>
        <h3 className="text-lg font-semibold text-slate-800 mb-4">
          {academicLevel === 'university' ? 'Departments & Specializations' : 'Subjects'}
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {displayedSubjects.map((s) => (
            <SubjectCard 
              key={s.id} 
              subject={s} 
              onClick={() => setRoute(AppRoute.STUDY_ASSISTANT)} 
            />
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <section className="lg:col-span-2">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-slate-800">Recent Activity</h3>
            <button 
              onClick={() => setRoute(AppRoute.LIBRARY)}
              className={`text-sm font-medium hover:underline ${levelAccent}`}
            >
              View All
            </button>
          </div>
          <div className="space-y-4">
            {recentItems.length > 0 ? (
              recentItems.map(item => (
                <div key={item.id} className="bg-white p-5 rounded-2xl border border-slate-100 flex items-center justify-between group shadow-sm transition-transform hover:-translate-y-0.5">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-xl">
                      {item.type === 'note' || item.type === 'concept-note' ? '📝' : item.type === 'summary' ? '📋' : item.type === 'explanation' ? '💡' : item.type === 'question-paper' ? '🖨️' : '🏗️'}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800">{item.title}</h4>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-bold uppercase tracking-wider ${item.level === 'university' ? 'bg-indigo-100 text-indigo-700' : 'bg-blue-100 text-blue-700'}`}>
                          {item.level}
                        </span>
                        <p className="text-[10px] text-slate-400 uppercase tracking-tighter">{item.subject} • {new Date(item.createdAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                  </div>
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => onSaveFile({ title: item.title, content: item.content, type: item.type })}
                        className="bg-slate-50 p-2 rounded-lg text-slate-400 hover:text-emerald-600"
                        title="Download to Save Files"
                      >
                        ⬇️
                      </button>
                      <button 
                        onClick={() => setRoute(AppRoute.LIBRARY)}
                        className={`bg-slate-50 p-2 rounded-lg text-slate-400 hover:${levelAccent}`}
                      >
                        Open
                      </button>
                    </div>
                </div>
              ))
            ) : (
              <div className="bg-white p-12 rounded-2xl border border-dashed border-slate-200 text-center">
                <p className="text-slate-400">Library is currently empty.</p>
                <button 
                  onClick={() => setRoute(AppRoute.CONCEPT_NOTES)}
                  className={`mt-4 px-6 py-2 text-white rounded-xl transition-all font-medium ${academicLevel === 'university' ? 'bg-indigo-600 hover:bg-indigo-700' : 'bg-blue-600 hover:bg-blue-700'}`}
                >
                  Create Quick Note
                </button>
              </div>
            )}
          </div>
        </section>

        <section className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Core Utilities</h3>
            <div className="bg-white p-6 rounded-2xl border border-slate-100 space-y-4 shadow-sm">
              <button 
                onClick={() => setRoute(AppRoute.STUDY_ASSISTANT)}
                className="w-full p-4 bg-indigo-50 rounded-xl text-left border border-indigo-100 hover:bg-indigo-100 transition-all group"
              >
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-lg">✨</span>
                  <span className="font-bold text-indigo-800">AI Assistance</span>
                </div>
                <p className="text-xs text-indigo-600">Get deep insights and research help</p>
              </button>
              <button 
                onClick={() => setRoute(AppRoute.CONCEPT_NOTES)}
                className="w-full p-4 bg-amber-50 rounded-xl text-left border border-amber-100 hover:bg-amber-100 transition-all group"
              >
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-lg">🗒️</span>
                  <span className="font-bold text-amber-800">Quick Recall Notes</span>
                </div>
                <p className="text-xs text-amber-600">High-density summary of any topic</p>
              </button>
              <button 
                onClick={() => setRoute(AppRoute.QUESTION_GENERATOR)}
                className="w-full p-4 bg-blue-50 rounded-xl text-left border border-blue-100 hover:bg-blue-100 transition-all group"
              >
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-lg">📋</span>
                  <span className="font-bold text-blue-800">Exam Generator</span>
                </div>
                <p className="text-xs text-blue-600">Create tests from specific topics</p>
              </button>
              <button 
                onClick={() => setRoute(AppRoute.PROJECT_PLANNER)}
                className="w-full p-4 bg-purple-50 rounded-xl text-left border border-purple-100 hover:bg-purple-100 transition-all group"
              >
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-lg">📅</span>
                  <span className="font-bold text-purple-800">{academicLevel === 'university' ? 'Research Guide' : 'Work Planner'}</span>
                </div>
                <p className="text-xs text-purple-600">{academicLevel === 'university' ? 'Thesis & research structuring' : 'Homework & project scheduling'}</p>
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
