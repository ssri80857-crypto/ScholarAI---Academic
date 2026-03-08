
import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import Sidebar from './components/Sidebar';
import LevelToggle from './components/LevelToggle';
import { AppRoute, SavedItem, ContentType, AcademicLevel, SavedFile } from './types';
import Dashboard from './views/Dashboard';
import StudyAssistant from './views/StudyAssistant';
import ProjectPlanner from './views/ProjectPlanner';
import QuestionGenerator from './views/QuestionGenerator';
import ConceptNotes from './views/ConceptNotes';
import Library from './views/Library';
import SaveFiles from './views/SaveFiles';
import Settings from './views/Settings';
import Feedback from './views/Feedback';
import WelcomeView from './views/WelcomeView';
import AuthView from './views/AuthView';
import ChangelogModal from './components/ChangelogModal';
import { APP_VERSION } from './changelog';

const App: React.FC = () => {
  const [currentRoute, setRoute] = useState<AppRoute>(AppRoute.DASHBOARD);
  const [academicLevel, setAcademicLevel] = useState<AcademicLevel>('school');
  const [savedItems, setSavedItems] = useState<SavedItem[]>([]);
  const [savedFiles, setSavedFiles] = useState<SavedFile[]>([]);
  const [user, setUser] = useState<{ id: string; email: string } | null>(null);
  const [isGuest, setIsGuest] = useState(false);
  const [guestTimeRemaining, setGuestTimeRemaining] = useState(300);
  const [isAuthChecking, setIsAuthChecking] = useState(true);
  const [showAuth, setShowAuth] = useState(false);
  const [authIsLogin, setAuthIsLogin] = useState(true);
  const [showChangelog, setShowChangelog] = useState(false);

  // Expose setRoute globally for Settings shortcuts
  useEffect(() => {
    (window as any).setAppRoute = setRoute;
    return () => { delete (window as any).setAppRoute; };
  }, []);

  // Study Assistant State Persistence
  const [assistantPrompt, setAssistantPrompt] = useState('');
  const [assistantResult, setAssistantResult] = useState('');
  const [assistantSources, setAssistantSources] = useState<{uri: string, title: string}[]>([]);
  const [assistantSubject, setAssistantSubject] = useState('');
  const [assistantType, setAssistantType] = useState<ContentType>('note');

  // Check auth on mount
  useEffect(() => {
    // Guest daily reset logic
    const today = new Date().toISOString().split('T')[0];
    const guestUsage = localStorage.getItem('guest_usage');
    if (guestUsage) {
      const { date, remaining } = JSON.parse(guestUsage);
      if (date === today) {
        setGuestTimeRemaining(remaining);
      } else {
        localStorage.setItem('guest_usage', JSON.stringify({ date: today, remaining: 300 }));
        setGuestTimeRemaining(300);
      }
    } else {
      localStorage.setItem('guest_usage', JSON.stringify({ date: today, remaining: 300 }));
      setGuestTimeRemaining(300);
    }

    fetch('/api/auth/me')
      .then(res => {
        if (!res.ok) throw new Error('Auth check failed');
        return res.json();
      })
      .then(data => {
        if (data.user) {
          setUser(data.user);
          // Check for version update after successful login
          const lastVersion = localStorage.getItem('scholar_app_version');
          if (lastVersion !== APP_VERSION) {
            setShowChangelog(true);
            localStorage.setItem('scholar_app_version', APP_VERSION);
          }
        }
        setIsAuthChecking(false);
      })
      .catch(err => {
        console.error('Auth check error:', err);
        setIsAuthChecking(false);
      });
  }, []);

  // Guest timer logic
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isGuest && guestTimeRemaining > 0) {
      timer = setInterval(() => {
        setGuestTimeRemaining(prev => {
          const next = prev - 1;
          if (next === 60) {
            alert("Only 1 minute of guest access remaining! Create an account to save your work.");
          }
          const today = new Date().toISOString().split('T')[0];
          localStorage.setItem('guest_usage', JSON.stringify({ date: today, remaining: next }));
          return next;
        });
      }, 1000);
    } else if (isGuest && guestTimeRemaining <= 0) {
      handleLogout();
      alert("Guest session expired for today. Please create an account to continue!");
    }
    return () => clearInterval(timer);
  }, [isGuest, guestTimeRemaining]);

  const handleLogout = async (mode: 'logout' | 'switch' | 'signout' = 'logout') => {
    try {
      if (!isGuest) {
        await fetch('/api/auth/logout', { method: 'POST' });
      }
      setUser(null);
      setIsGuest(false);
      setSavedItems([]);
      setSavedFiles([]);
      setRoute(AppRoute.DASHBOARD);
      
      if (mode === 'switch') {
        setAuthIsLogin(true);
        setShowAuth(true);
      } else {
        setShowAuth(false);
      }
    } catch (e) {
      console.error('Logout error:', e);
      setUser(null);
      setIsGuest(false);
      setSavedItems([]);
      setSavedFiles([]);
      setRoute(AppRoute.DASHBOARD);
      setShowAuth(false);
    }
  };

  const handleGuestLogin = () => {
    if (guestTimeRemaining <= 0) {
      alert("You have used your 5 minutes of guest access for today. Please sign in or create an account!");
      return;
    }
    setIsGuest(true);
    setUser({ id: 'guest', email: 'Guest User' });
    setSavedItems([]);
    setRoute(AppRoute.DASHBOARD);

    // Check for version update for guest too
    const lastVersion = localStorage.getItem('scholar_app_version');
    if (lastVersion !== APP_VERSION) {
      setShowChangelog(true);
      localStorage.setItem('scholar_app_version', APP_VERSION);
    }
  };

  // Load items from backend when user is logged in
  useEffect(() => {
    if (user) {
      fetch('/api/items')
        .then(res => {
          if (!res.ok) throw new Error('Failed to fetch items');
          return res.json();
        })
        .then(data => setSavedItems(data))
        .catch(err => console.error("Failed to fetch items", err));
    } else {
      setSavedItems([]);
    }
  }, [user]);

  // Load level from local storage
  useEffect(() => {
    try {
      const storedLevel = localStorage.getItem('scholar_level') as AcademicLevel;
      if (storedLevel) setAcademicLevel(storedLevel);
    } catch (e) {
      console.error('Failed to load level from localStorage', e);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('scholar_level', academicLevel);
    } catch (e) {
      console.error('Failed to save level to localStorage', e);
    }
  }, [academicLevel]);

  const handleSave = async (item: Omit<SavedItem, 'id' | 'createdAt' | 'isLocked' | 'level'>) => {
    if (isGuest) {
      alert("Guest mode: Your work cannot be saved to the library. Please create an account to save your progress!");
      return;
    }
    try {
      const response = await fetch('/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...item, level: academicLevel })
      });
      if (!response.ok) throw new Error('Failed to save item');
      const newItem = await response.json();
      setSavedItems(prev => [newItem, ...prev]);
      setRoute(AppRoute.LIBRARY);
    } catch (e) {
      console.error("Failed to save item", e);
      alert("Failed to save to library. Please check your connection.");
    }
  };

  const silentSave = async (item: Omit<SavedItem, 'id' | 'createdAt' | 'isLocked' | 'level'>) => {
    if (isGuest) return;
    try {
      const response = await fetch('/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...item, level: academicLevel })
      });
      if (!response.ok) throw new Error('Failed to silent save item');
      const newItem = await response.json();
      setSavedItems(prev => [newItem, ...prev]);
    } catch (e) {
      console.error("Failed to silent save item", e);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`/api/items/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Failed to delete item');
      setSavedItems(prev => prev.filter(i => i.id !== id));
    } catch (e) {
      console.error("Failed to delete item", e);
      alert("Failed to delete item. Please try again.");
    }
  };

  const toggleLock = async (id: string) => {
    const item = savedItems.find(i => i.id === id);
    if (!item) return;
    try {
      const response = await fetch(`/api/items/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isLocked: !item.isLocked })
      });
      if (!response.ok) throw new Error('Failed to toggle lock');
      setSavedItems(prev => prev.map(i => i.id === id ? { ...i, isLocked: !i.isLocked } : i));
    } catch (e) {
      console.error("Failed to toggle lock", e);
    }
  };

  const updateItemContent = async (id: string, newContent: string) => {
    const item = savedItems.find(i => i.id === id);
    if (!item || item.isLocked) return;
    try {
      const response = await fetch(`/api/items/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: newContent })
      });
      if (!response.ok) throw new Error('Failed to update item content');
      setSavedItems(prev => prev.map(i => i.id === id ? { ...i, content: newContent } : i));
    } catch (e) {
      console.error("Failed to update item content", e);
    }
  };

  if (isAuthChecking) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!user || showAuth) {
    if (showAuth) {
      return (
        <AuthView 
          onAuthSuccess={(u) => { setUser(u); setShowAuth(false); }} 
          onBack={() => setShowAuth(false)} 
          initialIsLogin={authIsLogin}
        />
      );
    }
    return (
      <WelcomeView 
        onAuth={(isLogin) => {
          setAuthIsLogin(isLogin);
          setShowAuth(true);
        }} 
        onGuest={handleGuestLogin}
        guestTimeRemaining={guestTimeRemaining}
      />
    );
  }

  const handleSaveFile = (file: Omit<SavedFile, 'id' | 'savedAt'>) => {
    if (isGuest) {
      alert("Guest mode: Your work cannot be saved. Please create an account!");
      return;
    }
    const newFile: SavedFile = {
      ...file,
      id: Math.random().toString(36).substr(2, 9),
      savedAt: Date.now()
    };
    setSavedFiles(prev => [newFile, ...prev]);
    alert("File saved to 'Saved Files'!");
  };

  const handleDeleteFile = (id: string) => {
    setSavedFiles(prev => prev.filter(f => f.id !== id));
  };

  const renderView = () => {
    switch (currentRoute) {
      case AppRoute.DASHBOARD:
        return (
          <Dashboard 
            setRoute={setRoute} 
            savedCount={savedItems.length} 
            recentItems={savedItems.slice(0, 3)} 
            academicLevel={academicLevel}
            onSaveFile={handleSaveFile}
          />
        );
      case AppRoute.STUDY_ASSISTANT:
        return (
          <StudyAssistant 
            onSave={handleSave} 
            silentSave={silentSave} 
            onSaveFile={handleSaveFile}
            level={academicLevel}
            persistedPrompt={assistantPrompt}
            setPersistedPrompt={setAssistantPrompt}
            persistedResult={assistantResult}
            setPersistedResult={setAssistantResult}
            persistedSources={assistantSources}
            setPersistedSources={setAssistantSources}
            persistedSubject={assistantSubject}
            setPersistedSubject={setAssistantSubject}
            persistedType={assistantType}
            setPersistedType={setAssistantType}
          />
        );
      case AppRoute.CONCEPT_NOTES:
        return <ConceptNotes onSave={handleSave} silentSave={silentSave} onSaveFile={handleSaveFile} level={academicLevel} />;
      case AppRoute.PROJECT_PLANNER:
        return <ProjectPlanner onSave={handleSave} silentSave={silentSave} onSaveFile={handleSaveFile} level={academicLevel} />;
      case AppRoute.QUESTION_GENERATOR:
        return <QuestionGenerator onSave={handleSave} silentSave={silentSave} onSaveFile={handleSaveFile} level={academicLevel} />;
      case AppRoute.LIBRARY:
        return (
          <Library 
            items={savedItems} 
            onDelete={handleDelete} 
            onToggleLock={toggleLock} 
            onUpdate={updateItemContent}
            onSaveFile={handleSaveFile}
          />
        );
      case AppRoute.SAVE_FILES:
        return (
          <SaveFiles 
            files={savedFiles}
            onDelete={handleDeleteFile}
          />
        );
      case AppRoute.SETTINGS:
        return (
          <Settings 
            academicLevel={academicLevel} 
            setAcademicLevel={setAcademicLevel} 
            userEmail={user.email} 
            onLogout={() => handleLogout('logout')}
            onSwitchAccount={() => handleLogout('switch')}
            onSignOut={() => handleLogout('signout')}
            isGuest={isGuest}
          />
        );
      case AppRoute.FEEDBACK:
        return <Feedback />;
      default:
        return <Dashboard setRoute={setRoute} savedCount={savedItems.length} recentItems={savedItems.slice(0, 3)} academicLevel={academicLevel} />;
    }
  };

  return (
    <div className={`min-h-screen flex transition-colors duration-500 ${academicLevel === 'university' ? 'bg-indigo-50/30' : 'bg-slate-50'}`}>
      <Sidebar 
        currentRoute={currentRoute} 
        setRoute={setRoute} 
        onLogout={() => handleLogout('logout')} 
        userEmail={user.email} 
        isGuest={isGuest}
        guestTimeRemaining={guestTimeRemaining}
      />
      <main className="flex-1 ml-64 p-8">
        <div className="max-w-6xl mx-auto space-y-8">
          {isGuest && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-amber-50 border border-amber-200 p-4 rounded-2xl flex items-center justify-between shadow-sm"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">⏳</span>
                <div>
                  <p className="text-sm font-bold text-amber-800">Guest Session Active</p>
                  <p className="text-xs text-amber-600">You have limited time to explore. Create an account to save your work permanently.</p>
                </div>
              </div>
              <button 
                onClick={() => handleLogout('switch')}
                className="bg-amber-600 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-amber-700 transition-colors"
              >
                Create Account
              </button>
            </motion.div>
          )}
          <div className="flex justify-center">
            <LevelToggle level={academicLevel} setLevel={setAcademicLevel} />
          </div>
          {renderView()}
        </div>
      </main>
      
      {isGuest && (
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-8 right-8 z-[90] bg-slate-900 text-white px-6 py-3 rounded-2xl shadow-2xl border border-slate-700 flex items-center gap-4"
        >
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Guest Session</span>
            <span className={`text-xl font-black tabular-nums ${guestTimeRemaining < 60 ? 'text-red-400 animate-pulse' : 'text-emerald-400'}`}>
              {Math.floor(guestTimeRemaining / 60)}:{(guestTimeRemaining % 60).toString().padStart(2, '0')}
            </span>
          </div>
          <div className="w-px h-8 bg-slate-700"></div>
          <button 
            onClick={() => handleLogout('switch')}
            className="text-xs font-bold bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-xl transition-colors"
          >
            Upgrade
          </button>
        </motion.div>
      )}

      <ChangelogModal isOpen={showChangelog} onClose={() => setShowChangelog(false)} />
    </div>
  );
};

export default App;
