
import React from 'react';
import { Subject } from '../types';

interface SubjectCardProps {
  subject: Subject;
  onClick: () => void;
}

const SubjectCard: React.FC<SubjectCardProps> = ({ subject, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="bg-white p-6 rounded-2xl border border-slate-100 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-500/5 transition-all group text-left"
    >
      <div className={`${subject.color} w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform`}>
        {subject.icon}
      </div>
      <h3 className="font-bold text-slate-800">{subject.name}</h3>
      <p className="text-xs text-slate-500 mt-1">Start exploring</p>
    </button>
  );
};

export default SubjectCard;
