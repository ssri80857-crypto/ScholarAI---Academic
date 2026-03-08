
import React from 'react';
import { motion } from 'motion/react';
import { SavedFile } from '../types';

interface SavedFilesProps {
  files: SavedFile[];
  onDelete: (id: string) => void;
}

const SavedFiles: React.FC<SavedFilesProps> = ({ files, onDelete }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div className="space-y-2">
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Saved Files</h2>
        <p className="text-slate-500 font-medium">Resources and documents you've collected</p>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden">
        {files.length > 0 ? (
          <div className="divide-y divide-slate-100">
            {files.map((file) => (
              <div key={file.id} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-colors group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-2xl">
                    {file.type === 'pdf' ? '📄' : '🔗'}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">{file.title}</h4>
                    <p className="text-xs text-slate-400 uppercase tracking-widest mt-1">
                      Saved on {new Date(file.savedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {file.url ? (
                    <a 
                      href={file.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
                    >
                      Open Link
                    </a>
                  ) : file.content ? (
                    <button 
                      onClick={() => {
                        const blob = new Blob([file.content!], { type: 'text/plain' });
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `${file.title.replace(/\s+/g, '_')}.txt`;
                        a.click();
                        URL.revokeObjectURL(url);
                      }}
                      className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200 flex items-center gap-2"
                    >
                      <span>⬇️</span> Download
                    </button>
                  ) : null}
                  <button 
                    onClick={() => onDelete(file.id)}
                    className="p-2 text-slate-300 hover:text-red-500 transition-colors"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-20 text-center space-y-4">
            <div className="text-6xl opacity-20">📂</div>
            <div className="max-w-xs mx-auto">
              <h4 className="font-bold text-slate-800">No saved files yet</h4>
              <p className="text-sm text-slate-400 mt-1">Files and resources you save from AI Assistance will appear here.</p>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default SavedFiles;
