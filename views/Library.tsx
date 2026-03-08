
import React, { useState } from 'react';
import { SavedItem, AcademicLevel } from '../types';

interface LibraryProps {
  items: SavedItem[];
  onDelete: (id: string) => void;
  onToggleLock: (id: string) => void;
  onUpdate: (id: string, content: string) => void;
  onSaveFile: (file: { title: string; content: string; type: string }) => void;
}

const Library: React.FC<LibraryProps> = ({ items, onDelete, onToggleLock, onUpdate, onSaveFile }) => {
  const [selectedItem, setSelectedItem] = useState<SavedItem | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLevel, setFilterLevel] = useState<AcademicLevel | 'all'>('all');

  const filteredItems = items.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.subject.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLevel = filterLevel === 'all' || item.level === filterLevel;
    return matchesSearch && matchesLevel;
  });

  const displayItem = selectedItem ? items.find(i => i.id === selectedItem.id) : null;

  return (
    <div className="flex gap-8 animate-in fade-in duration-500 h-[calc(100vh-180px)]">
      {/* Sidebar List */}
      <div className="w-1/3 flex flex-col gap-4 h-full">
        <header>
          <h2 className="text-3xl font-bold text-slate-800">Library</h2>
          <p className="text-slate-500 mt-1">Stored {filterLevel !== 'all' ? filterLevel : 'academic'} insights.</p>
        </header>

        <div className="flex flex-col gap-2">
          <div className="relative">
            <input 
              type="text"
              placeholder="Search library..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl px-10 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-sm shadow-sm"
            />
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm">🔍</span>
          </div>
          
          <div className="flex gap-2 p-1 bg-slate-100 rounded-xl border border-slate-200">
            {['all', 'school', 'university'].map(l => (
              <button
                key={l}
                onClick={() => setFilterLevel(l as any)}
                className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all ${
                  filterLevel === l ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
          {filteredItems.length > 0 ? (
            filteredItems.map(item => (
              <button
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className={`w-full p-4 rounded-2xl text-left transition-all border ${
                  selectedItem?.id === item.id 
                    ? 'bg-slate-800 border-slate-800 text-white shadow-lg' 
                    : 'bg-white border-slate-100 hover:border-slate-300 text-slate-700 shadow-sm'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className={`text-[9px] font-black uppercase tracking-[0.2em] px-2 py-0.5 rounded ${
                    selectedItem?.id === item.id ? 'bg-white/10 text-white' : (item.level === 'university' ? 'bg-indigo-50 text-indigo-600' : 'bg-blue-50 text-blue-600')
                  }`}>
                    {item.level} • {item.type}
                  </span>
                  {item.isLocked && <span className="text-xs">🔒</span>}
                </div>
                <h4 className="font-bold truncate text-sm">{item.title}</h4>
                <p className={`text-[10px] mt-1 opacity-60 uppercase tracking-tighter`}>
                  {item.subject} • {new Date(item.createdAt).toLocaleDateString()}
                </p>
              </button>
            ))
          ) : (
            <div className="text-center py-12 text-slate-400 text-sm italic">
              No items in this collection.
            </div>
          )}
        </div>
      </div>

      {/* Reader / Editor View */}
      <div className="flex-1 h-full bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
        {displayItem ? (
          <>
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                   <span className={`text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full ${displayItem.level === 'university' ? 'bg-indigo-100 text-indigo-700' : 'bg-blue-100 text-blue-700'}`}>
                    {displayItem.level}
                   </span>
                   <span className="text-slate-300 text-xs">/</span>
                   <span className="text-[9px] font-bold uppercase tracking-widest text-slate-500">{displayItem.type}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-800 truncate">{displayItem.title}</h3>
              </div>
              <div className="flex gap-2 shrink-0">
                <button
                  onClick={() => onToggleLock(displayItem.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                    displayItem.isLocked 
                      ? 'bg-amber-50 text-amber-700 border-amber-200' 
                      : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
                  }`}
                >
                  {displayItem.isLocked ? '🔓 Unlock' : '🔒 Lock'}
                </button>
                <button
                  onClick={() => onSaveFile({ title: displayItem.title, content: displayItem.content, type: displayItem.type })}
                  className="px-4 py-2 bg-slate-800 text-white border border-slate-700 rounded-xl text-xs font-bold hover:bg-slate-900 transition-all flex items-center gap-2"
                >
                  <span>⬇️</span> Download
                </button>
                <button
                  onClick={() => {
                    if(confirm("Permanently remove this record?")) {
                      onDelete(displayItem.id);
                      setSelectedItem(null);
                    }
                  }}
                  className="px-4 py-2 bg-rose-50 text-rose-600 border border-rose-100 rounded-xl text-xs font-bold hover:bg-rose-100 transition-all"
                >
                  Delete
                </button>
              </div>
            </div>
            <div className="flex-1 p-8 overflow-y-auto">
              {displayItem.isLocked ? (
                <div className={`markdown-content text-slate-800 whitespace-pre-wrap select-text leading-relaxed ${displayItem.type === 'question-paper' ? 'font-serif' : ''}`}>
                  {displayItem.content}
                </div>
              ) : (
                <textarea
                  className="w-full h-full text-slate-800 outline-none resize-none leading-relaxed text-base bg-blue-50/20 p-6 rounded-2xl border border-dashed border-blue-200 focus:border-blue-400 transition-colors"
                  value={displayItem.content}
                  onChange={(e) => onUpdate(displayItem.id, e.target.value)}
                  placeholder="Editable workspace..."
                />
              )}
            </div>
          </>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center p-12 space-y-4">
            <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center text-5xl opacity-40 animate-pulse">
              🏛️
            </div>
            <div className="max-w-xs">
              <h4 className="font-bold text-slate-800">Academic Archive</h4>
              <p className="text-sm text-slate-400 mt-1">Select a stored document to review your academic progress.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Library;
