import React, { useState, useEffect } from 'react';
import { ProgressState } from './types';
import { QUESTIONS } from './data/questions';
import Dashboard from './components/Dashboard';
import SqlPlayground from './components/SqlPlayground';
import { 
  Database, 
  Award, 
  RotateCcw, 
  Terminal,
  HelpCircle,
  Menu,
  X,
  BookOpen,
  Layers,
  Network,
  Cpu,
  Home,
  ChevronRight,
  TrendingUp
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const LOCAL_STORAGE_KEY = 'sql_playground_progress_v2';

const INITIAL_PROGRESS: ProgressState = {
  completedIds: [],
  starredIds: [],
  draftQueries: {},
  totalXp: 0
};

export default function App() {
  const [progress, setProgress] = useState<ProgressState>(INITIAL_PROGRESS);
  const [currentQuestionId, setCurrentQuestionId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // 1. Load progress on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (stored) {
        setProgress(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to parse local storage progress', e);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // 2. Save progress to local storage
  const saveProgress = (newProgress: ProgressState) => {
    setProgress(newProgress);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newProgress));
    } catch (e) {
      console.error('Failed to save progress to local storage', e);
    }
  };

  // 3. Clear progress
  const handleResetProgress = () => {
    if (confirm('Are you sure you want to delete all your completed question logs, total XP, and drafts? This cannot be undone.')) {
      saveProgress(INITIAL_PROGRESS);
      setCurrentQuestionId(null);
      setSelectedCategory('all');
    }
  };

  // 4. Update draft queries during typing
  const handleUpdateDraft = (questionId: string, query: string) => {
    const updatedDrafts = { ...progress.draftQueries, [questionId]: query };
    saveProgress({
      ...progress,
      draftQueries: updatedDrafts
    });
  };

  // 5. Add completed question and grant XP
  const handleCompleteQuestion = (questionId: string, xp: number) => {
    const isAlreadyCompleted = progress.completedIds.includes(questionId);
    if (isAlreadyCompleted) return; // Prevent infinite grinding of same question

    const newCompleted = [...progress.completedIds, questionId];
    const newXp = progress.totalXp + xp;

    saveProgress({
      ...progress,
      completedIds: newCompleted,
      totalXp: newXp
    });
  };

  // Get active question
  const activeQuestion = QUESTIONS.find(q => q.id === currentQuestionId);

  // Calculate stats
  const currentLevel = Math.floor(progress.totalXp / 300) + 1;
  const completedCount = progress.completedIds.length;
  const totalCount = QUESTIONS.length;
  const masteryPct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  // Dynamic Seniority Benchmark Labels
  let yoeBenchmark = 'Entry-Level Core Practice';
  if (masteryPct >= 80) {
    yoeBenchmark = '4.5+ YOE Benchmark Reached (Elite)';
  } else if (masteryPct >= 50) {
    yoeBenchmark = '3.5+ YOE Senior Target Reached';
  } else if (masteryPct >= 20) {
    yoeBenchmark = '2.0+ YOE Mid-Level Progressing';
  }

  // Sidebar item configuration
  const sidebarCategories = [
    { id: 'all', label: 'All Learning Paths', icon: Home, color: 'text-slate-400' },
    { id: 'window_functions', label: 'Window Functions', icon: Layers, color: 'text-indigo-400' },
    { id: 'ctes', label: 'WITH CTEs (With Clauses)', icon: Database, color: 'text-purple-400' },
    { id: 'joins', label: 'Complex Joins', icon: Network, color: 'text-emerald-400' },
    { id: 'optimization', label: 'Query Optimization', icon: Cpu, color: 'text-amber-400' },
    { id: 'theory', label: 'SQL Theory & Interview Qs', icon: BookOpen, color: 'text-rose-400' }
  ];

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center font-sans">
        <div className="text-center space-y-4">
          <Database className="w-12 h-12 text-indigo-500 animate-bounce mx-auto" />
          <h3 className="font-bold text-white text-base tracking-tight">Initializing Database Sandbox...</h3>
          <p className="text-xs text-slate-400">Loading learning schemas & seeding records</p>
        </div>
      </div>
    );
  }

  // Active question's display category
  const activeCategoryObj = sidebarCategories.find(c => c.id === (activeQuestion?.category || selectedCategory));

  return (
    <div className="flex h-screen w-screen bg-slate-50 text-slate-900 overflow-hidden font-sans">
      
      {/* LEFT SIDEBAR: Topic Navigation (Persistent Desktop, Mobile Drawer) */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-slate-950 text-slate-300 flex flex-col shrink-0 border-r border-slate-800 transition-transform duration-300 ease-in-out md:translate-x-0 md:static
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        
        {/* Brand Banner */}
        <div className="p-6 border-b border-slate-900 bg-slate-950 flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <div 
              onClick={() => {
                setCurrentQuestionId(null);
                setSelectedCategory('all');
                setIsSidebarOpen(false);
              }}
              className="flex items-center gap-2.5 cursor-pointer hover:opacity-85 transition"
            >
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-white shadow-sm shadow-indigo-600/30">
                SQL
              </div>
              <div>
                <span className="text-lg font-black tracking-tight text-white block leading-none">QueryPro</span>
                <span className="text-[9px] text-slate-500 font-mono font-bold tracking-wider uppercase block mt-1">Practice Sandbox v2</span>
              </div>
            </div>

            {/* Mobile Close Button */}
            <button 
              onClick={() => setIsSidebarOpen(false)}
              className="md:hidden p-1.5 hover:bg-slate-900 rounded-lg text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Navigation items */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2 px-3">
            Learning Paths
          </div>
          
          {sidebarCategories.map((cat) => {
            const Icon = cat.icon;
            const isActive = currentQuestionId === null && selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  setCurrentQuestionId(null);
                  setSelectedCategory(cat.id);
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 text-xs font-semibold rounded-lg transition-colors group ${
                  isActive 
                    ? 'bg-slate-800 text-white' 
                    : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-indigo-400' : 'bg-slate-700 group-hover:bg-slate-500'}`} />
                  <Icon className={`w-3.5 h-3.5 ${cat.color}`} />
                  <span>{cat.label}</span>
                </div>
                <ChevronRight className={`w-3 h-3 text-slate-600 group-hover:text-slate-400 transition-transform ${isActive ? 'translate-x-0.5' : ''}`} />
              </button>
            );
          })}
        </nav>

        {/* Dynamic Progress Indicator panel */}
        <div className="p-5 border-t border-slate-900 bg-slate-950/40">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2.5 px-1">
            Your Progress
          </div>
          <div className="px-1 space-y-3">
            <div className="flex justify-between items-end text-xs">
              <span className="font-bold text-slate-300">Mastery</span>
              <span className="text-emerald-400 font-mono font-bold">{masteryPct}%</span>
            </div>
            
            <div className="w-full bg-slate-900 rounded-full h-1.5 overflow-hidden">
              <div 
                className="bg-emerald-500 h-1.5 rounded-full transition-all duration-700" 
                style={{ width: `${masteryPct}%` }}
              />
            </div>

            <div className="text-[10px] font-bold text-slate-400 flex items-center gap-1.5 pt-1">
              <TrendingUp className="w-3.5 h-3.5 text-indigo-400" />
              <span>{yoeBenchmark}</span>
            </div>
          </div>
        </div>

      </aside>

      {/* MOBILE BACKDROP FOR DRAWER */}
      {isSidebarOpen && (
        <div 
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-xs md:hidden"
        />
      )}

      {/* MAIN WORKSPACE */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        
        {/* TOP HEADER */}
        <header className="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-4 sm:px-6 shrink-0 z-10">
          
          {/* Left section: breadcrumbs */}
          <div className="flex items-center gap-3 text-xs sm:text-sm">
            {/* Hamburger button for mobile */}
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="md:hidden p-1.5 -ml-1 hover:bg-slate-100 rounded-lg text-slate-600 transition"
              title="Toggle sidebar"
            >
              <Menu className="w-5 h-5" />
            </button>

            <span className="text-slate-400 hidden sm:inline">Category:</span>
            <span className="font-bold text-slate-800">{activeCategoryObj?.label || 'General Sandbox'}</span>
            {activeQuestion && (
              <>
                <span className="text-slate-300">/</span>
                <span className="text-slate-600 font-semibold truncate max-w-[150px] sm:max-w-[240px]">{activeQuestion.title}</span>
              </>
            )}
          </div>

          {/* Right section: user credentials & level */}
          <div className="flex items-center gap-3 sm:gap-4">
            
            {/* Interactive Level Gauge */}
            <div className="flex items-center gap-2 bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-700 shadow-xs">
              <Award className="w-4 h-4 text-indigo-600" />
              <span>Lvl {currentLevel}</span>
              <span className="w-1 h-1 rounded-full bg-slate-300" />
              <span className="text-slate-500 font-mono">{progress.totalXp} XP</span>
            </div>

            {/* Reset Logs action */}
            <button
              onClick={handleResetProgress}
              title="Reset practice logs and sandbox state"
              className="p-2 bg-slate-100 hover:bg-slate-200 hover:text-slate-800 text-slate-500 rounded-xl border border-slate-200 transition"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

          </div>

        </header>

        {/* CONTAINER VIEWPORT */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 bg-slate-50">
          <AnimatePresence mode="wait">
            {!currentQuestionId ? (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.2 }}
                className="max-w-7xl mx-auto w-full"
              >
                <Dashboard 
                  progress={progress}
                  onSelectQuestion={(id) => setCurrentQuestionId(id)}
                  activeCategory={selectedCategory}
                  setActiveCategory={setSelectedCategory}
                />
              </motion.div>
            ) : (
              activeQuestion && (
                <motion.div
                  key={`playground-${activeQuestion.id}`}
                  initial={{ opacity: 0, scale: 0.99 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.99 }}
                  transition={{ duration: 0.15 }}
                  className="w-full h-full"
                >
                  <SqlPlayground 
                    question={activeQuestion}
                    draftQuery={progress.draftQueries[activeQuestion.id] || ''}
                    onUpdateDraft={(q) => handleUpdateDraft(activeQuestion.id, q)}
                    onComplete={(xp) => handleCompleteQuestion(activeQuestion.id, xp)}
                    onBackToDashboard={() => setCurrentQuestionId(null)}
                    isCompletedBefore={progress.completedIds.includes(activeQuestion.id)}
                  />
                </motion.div>
              )
            )}
          </AnimatePresence>
        </main>

        {/* STATUS FOOTER BAR */}
        <footer className="h-10 bg-white border-t border-slate-200 flex items-center justify-between px-6 text-[10px] text-slate-400 shrink-0 font-sans">
          <span className="font-semibold">&copy; {new Date().getFullYear()} SQL Practice Playground</span>
          <div className="hidden sm:flex items-center gap-3 font-mono font-bold tracking-wider uppercase text-[9px] text-slate-400">
            <span>Window Functions</span>
            <span className="w-1 h-1 rounded-full bg-slate-200" />
            <span>CTEs</span>
            <span className="w-1 h-1 rounded-full bg-slate-200" />
            <span>Complex Joins</span>
            <span className="w-1 h-1 rounded-full bg-slate-200" />
            <span>Query Optimization</span>
          </div>
        </footer>

      </div>

    </div>
  );
}
