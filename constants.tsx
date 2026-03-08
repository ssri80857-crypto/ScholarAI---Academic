
import React from 'react';
import { Subject } from './types';

export const UNIVERSITY_ONLY_IDS = [
  'physics', 'chemistry', 'bio', 'cs', 'eng', 'med', 
  'nursing', 'law', 'biz', 'econ', 'psych', 'soc', 
  'polisci', 'philosophy', 'arch', 'arts', 'data-sci',
  'biotech', 'lit', 'anthro', 'marketing', 'journalism'
];

export const SUBJECTS: Subject[] = [
  // --- CORE SCHOOL & SHARED ---
  { id: 'math', name: 'Mathematics', color: 'bg-blue-500', icon: '📐' },
  { id: 'ela', name: 'English Language Arts', color: 'bg-rose-600', icon: '✍️' },
  { id: 'gen-science', name: 'General Science', color: 'bg-emerald-400', icon: '🧪' },
  { id: 'social-studies', name: 'Social Studies', color: 'bg-orange-400', icon: '🌍' },
  { id: 'geography', name: 'Geography', color: 'bg-cyan-500', icon: '🗺️' },
  { id: 'history', name: 'History', color: 'bg-yellow-800', icon: '📜' },
  { id: 'comp-school', name: 'Computer Science (School)', color: 'bg-cyan-600', icon: '🖥️' },
  { id: 'sec-lang', name: 'Second Language (Hindi/Telugu/Other)', color: 'bg-rose-400', icon: '📖' },
  { id: 'languages', name: 'Foreign Languages', color: 'bg-indigo-400', icon: '🗣️' },

  // --- UNIVERSITY SPECIALIZATIONS (STEM & HEALTH) ---
  { id: 'physics', name: 'Physics', color: 'bg-indigo-600', icon: '⚛️' },
  { id: 'chemistry', name: 'Chemistry', color: 'bg-emerald-600', icon: '🧪' },
  { id: 'bio', name: 'Biology', color: 'bg-green-600', icon: '🧬' },
  { id: 'cs', name: 'Computer Science', color: 'bg-slate-900', icon: '💻' },
  { id: 'data-sci', name: 'Data Science', color: 'bg-blue-900', icon: '📊' },
  { id: 'biotech', name: 'Biotechnology', color: 'bg-teal-600', icon: '🧫' },
  { id: 'eng', name: 'Engineering', color: 'bg-zinc-600', icon: '⚙️' },
  { id: 'med', name: 'Medicine & Surgery', color: 'bg-red-600', icon: '⚕️' },
  { id: 'nursing', name: 'Nursing & Health', color: 'bg-rose-400', icon: '🩺' },
  
  // --- UNIVERSITY SPECIALIZATIONS (SOCIAL SCIENCES & BUSINESS) ---
  { id: 'law', name: 'Law & Jurisprudence', color: 'bg-slate-800', icon: '⚖️' },
  { id: 'biz', name: 'Business & Finance', color: 'bg-emerald-700', icon: '💰' },
  { id: 'econ', name: 'Economics', color: 'bg-lime-600', icon: '📈' },
  { id: 'marketing', name: 'Marketing', color: 'bg-orange-600', icon: '📣' },
  { id: 'psych', name: 'Psychology', color: 'bg-pink-500', icon: '🧠' },
  { id: 'soc', name: 'Sociology', color: 'bg-orange-500', icon: '👥' },
  { id: 'polisci', name: 'Political Science', color: 'bg-sky-700', icon: '🗳️' },
  { id: 'anthro', name: 'Anthropology', color: 'bg-stone-500', icon: '🦴' },
  
  // --- HUMANITIES & ARTS ---
  { id: 'philosophy', name: 'Philosophy', color: 'bg-violet-800', icon: '💭' },
  { id: 'lit', name: 'Literature', color: 'bg-amber-700', icon: '📚' },
  { id: 'journalism', name: 'Journalism', color: 'bg-slate-600', icon: '📰' },
  { id: 'arch', name: 'Architecture', color: 'bg-neutral-700', icon: '🏛️' },
  { id: 'arts', name: 'Fine Arts', color: 'bg-gradient-to-br from-purple-500 to-pink-500', icon: '🎨' },
  
  // --- GENERAL ---
  { id: 'other', name: 'Other Subjects', color: 'bg-slate-400', icon: '📓' },
];

export const APP_NAME = "ScholarAI";
