
import React from 'react';
import { AcademicLevel } from '../types';

interface LevelToggleProps {
  level: AcademicLevel;
  setLevel: (level: AcademicLevel) => void;
}

const LevelToggle: React.FC<LevelToggleProps> = ({ level, setLevel }) => {
  return (
    <div className="flex bg-slate-100 p-1 rounded-2xl border border-slate-200 w-fit self-center">
      <button
        onClick={() => setLevel('school')}
        className={`px-6 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${
          level === 'school' 
            ? 'bg-white text-blue-600 shadow-sm' 
            : 'text-slate-500 hover:text-slate-700'
        }`}
      >
        <span>🏫</span> School
      </button>
      <button
        onClick={() => setLevel('university')}
        className={`px-6 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${
          level === 'university' 
            ? 'bg-white text-indigo-600 shadow-sm' 
            : 'text-slate-500 hover:text-slate-700'
        }`}
      >
        <span>🎓</span> University
      </button>
    </div>
  );
};

export default LevelToggle;
