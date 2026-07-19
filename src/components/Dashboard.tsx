import React, { useState } from 'react';
import { Question, ProgressState } from '../types';
import { QUESTIONS } from '../data/questions';
import { THEORY_QUESTIONS } from '../data/theoryQuestions';
import { WINDOW_FUNCTION_PROBLEMS } from '../data/theoryWindowFunctions';
import { 
  Database, 
  Award, 
  CheckCircle2, 
  Search, 
  SlidersHorizontal, 
  BookOpen, 
  ArrowRight, 
  TrendingUp, 
  Layers, 
  Cpu, 
  Network,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface DashboardProps {
  progress: ProgressState;
  onSelectQuestion: (questionId: string) => void;
  activeCategory?: string;
  setActiveCategory?: (category: string) => void;
}

export default function Dashboard({ 
  progress, 
  onSelectQuestion,
  activeCategory: propActiveCategory,
  setActiveCategory: propSetActiveCategory
}: DashboardProps) {
  const [localActiveCategory, setLocalActiveCategory] = useState<string>('all');
  
  const activeCategory = propActiveCategory !== undefined ? propActiveCategory : localActiveCategory;
  const setActiveCategory = propSetActiveCategory !== undefined ? propSetActiveCategory : setLocalActiveCategory;
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('all');
  const [selectedTopicGuide, setSelectedTopicGuide] = useState<string>('window');

  // Compute metrics
  const completedCount = progress.completedIds.length;
  const totalCount = QUESTIONS.length;
  const pctCompleted = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  
  const currentLevel = Math.floor(progress.totalXp / 300) + 1;
  const xpNeededForNextLevel = 300 - (progress.totalXp % 300);
  const lvlProgressPct = ((progress.totalXp % 300) / 300) * 100;

  // Filter questions
  const filteredQuestions = QUESTIONS.filter(q => {
    const matchesCategory = activeCategory === 'all' || q.category === activeCategory;
    const matchesDifficulty = difficultyFilter === 'all' || q.difficulty === difficultyFilter;
    const matchesSearch = q.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          q.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          q.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesDifficulty && matchesSearch;
  });

  const [expandedTheoryIds, setExpandedTheoryIds] = useState<Record<string, boolean>>({});

  const filteredTheoryQuestions = THEORY_QUESTIONS.filter(t => {
    const matchesSearch = t.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.topic.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  const toggleTheoryExpand = (id: string) => {
    setExpandedTheoryIds(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const [activeTheorySubTab, setActiveTheorySubTab] = useState<'challenges' | 'general'>('challenges');
  const [expandedWindowProblemIds, setExpandedWindowProblemIds] = useState<Record<string, boolean>>({});

  const filteredWindowProblems = WINDOW_FUNCTION_PROBLEMS.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.objective.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.question.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  const toggleWindowProblemExpand = (id: string) => {
    setExpandedWindowProblemIds(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Shared helper to render answers with custom code-block parsing
  const renderAnswer = (text: string) => {
    const parts = text.split(/(```[\s\S]*?```)/g);
    return parts.map((part, index) => {
      if (part.startsWith('```')) {
        const lines = part.split('\n');
        const lang = lines[0].replace('```', '').trim() || 'sql';
        const code = lines.slice(1, lines.length - 1).join('\n');
        return (
          <div key={index} className="my-3 font-mono text-[11px] leading-relaxed rounded-xl overflow-hidden bg-slate-950 border border-slate-800 shadow-inner">
            <div className="bg-slate-900 px-4 py-1.5 flex justify-between items-center border-b border-slate-800 text-[10px] text-slate-400 uppercase font-bold tracking-wider">
              <span>{lang}</span>
              <span className="text-indigo-400 font-semibold font-sans lowercase">click to select all</span>
            </div>
            <pre className="p-4 overflow-x-auto text-indigo-200 select-all font-mono leading-normal">{code}</pre>
          </div>
        );
      }
      return (
        <div key={index} className="text-neutral-600 leading-relaxed font-sans space-y-2 text-xs">
          {part.split('\n\n').map((paragraph, pIdx) => {
            if (!paragraph.trim()) return null;
            return (
              <p key={pIdx}>
                {paragraph.split('\n').map((line, lIdx) => {
                  const inlineParts = line.split(/(`[^`]+`)/g);
                  return (
                    <span key={lIdx}>
                      {inlineParts.map((subPart, sIdx) => {
                        if (subPart.startsWith('`') && subPart.endsWith('`')) {
                          return (
                            <code key={sIdx} className="bg-neutral-100 text-rose-600 px-1 py-0.5 rounded font-mono text-[10px] font-bold">
                              {subPart.slice(1, -1)}
                            </code>
                          );
                        }
                        return subPart;
                      })}
                      {lIdx < paragraph.split('\n').length - 1 && <br />}
                    </span>
                  );
                })}
              </p>
            );
          })}
        </div>
      );
    });
  };

  // Category counts
  const categoryStats = {
    window_functions: {
      label: 'Window Functions',
      icon: Layers,
      color: 'from-blue-500 to-indigo-600',
      text: 'text-blue-600',
      total: QUESTIONS.filter(q => q.category === 'window_functions').length,
      completed: QUESTIONS.filter(q => q.category === 'window_functions' && progress.completedIds.includes(q.id)).length
    },
    ctes: {
      label: 'CTEs (With Clauses)',
      icon: Database,
      color: 'from-purple-500 to-pink-600',
      text: 'text-purple-600',
      total: QUESTIONS.filter(q => q.category === 'ctes').length,
      completed: QUESTIONS.filter(q => q.category === 'ctes' && progress.completedIds.includes(q.id)).length
    },
    joins: {
      label: 'Complex Joins',
      icon: Network,
      color: 'from-emerald-500 to-teal-600',
      text: 'text-emerald-600',
      total: QUESTIONS.filter(q => q.category === 'joins').length,
      completed: QUESTIONS.filter(q => q.category === 'joins' && progress.completedIds.includes(q.id)).length
    },
    optimization: {
      label: 'Query Optimization',
      icon: Cpu,
      color: 'from-amber-500 to-orange-600',
      text: 'text-amber-600',
      total: QUESTIONS.filter(q => q.category === 'optimization').length,
      completed: QUESTIONS.filter(q => q.category === 'optimization' && progress.completedIds.includes(q.id)).length
    },
    theory: {
      label: 'Theory & Interview',
      icon: BookOpen,
      color: 'from-rose-500 to-pink-600',
      text: 'text-rose-600',
      total: THEORY_QUESTIONS.length,
      completed: 0
    }
  };

  return (
    <div className="space-y-8" id="sql_dashboard">
      {/* Welcome Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-slate-900 text-white p-8 md:p-10 border border-slate-800 shadow-xl">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 rounded-full bg-indigo-600/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-80 h-80 rounded-full bg-emerald-600/10 blur-3xl" />
        
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs font-medium text-indigo-400">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Designed for 4.5+ YOE Senior Candidates
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight font-sans">
            Advanced SQL Practice Playground
          </h1>
          <p className="text-neutral-400 text-sm md:text-base leading-relaxed">
            Master complex analytical queries, recursive relations, gaps-and-islands, 
            and query tunings in an interactive sandbox. All challenges are curated from 
            real senior interview slates, LeetCode, and <strong>practicewindowfunctions.com</strong>.
          </p>
        </div>
      </div>

      {/* Progress & Stats Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="stats_grid">
        {/* Level / XP Progress Card */}
        <div className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm flex flex-col justify-between" id="level_xp_card">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">Practitioner Level</p>
              <h3 className="text-2xl font-bold text-neutral-900 mt-1">Lvl {currentLevel}</h3>
            </div>
            <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600">
              <Award className="w-6 h-6" />
            </div>
          </div>
          <div className="space-y-2 mt-6">
            <div className="flex justify-between text-xs font-medium text-neutral-600">
              <span>{progress.totalXp} Total XP</span>
              <span>{xpNeededForNextLevel} XP to Lvl {currentLevel + 1}</span>
            </div>
            <div className="w-full bg-neutral-100 h-3 rounded-full overflow-hidden">
              <div 
                className="bg-indigo-600 h-full rounded-full transition-all duration-500 ease-out"
                style={{ width: `${lvlProgressPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Completion Circular Progress Card */}
        <div className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm flex items-center justify-between" id="completion_card">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">Total Completion</p>
            <h3 className="text-2xl font-bold text-neutral-900 mt-1">
              {completedCount} <span className="text-neutral-400 font-normal">/ {totalCount}</span>
            </h3>
            <p className="text-xs text-neutral-500">Challenges solved successfully</p>
          </div>
          <div className="relative flex items-center justify-center w-20 h-20">
            <svg className="w-20 h-20 transform -rotate-90">
              <circle
                cx="40"
                cy="40"
                r="34"
                className="stroke-neutral-100 fill-none"
                strokeWidth="6"
              />
              <circle
                cx="40"
                cy="40"
                r="34"
                className="stroke-emerald-500 fill-none transition-all duration-500 ease-out"
                strokeWidth="6"
                strokeDasharray={2 * Math.PI * 34}
                strokeDashoffset={2 * Math.PI * 34 * (1 - pctCompleted / 100)}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute text-sm font-bold text-neutral-800">{pctCompleted}%</span>
          </div>
        </div>

        {/* Categories Quick Summary */}
        <div className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm flex flex-col justify-between" id="category_summary_card">
          <div className="flex justify-between items-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">Syllabus Progress</p>
            <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full">
              Live Evaluation
            </span>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div className="p-2 border border-neutral-100 bg-neutral-50/50 rounded-xl">
              <span className="text-[10px] text-neutral-500 block uppercase tracking-wide font-medium">Window Fns</span>
              <span className="text-base font-bold text-neutral-800">{categoryStats.window_functions.completed}/{categoryStats.window_functions.total}</span>
            </div>
            <div className="p-2 border border-neutral-100 bg-neutral-50/50 rounded-xl">
              <span className="text-[10px] text-neutral-500 block uppercase tracking-wide font-medium">WITH CTEs</span>
              <span className="text-base font-bold text-neutral-800">{categoryStats.ctes.completed}/{categoryStats.ctes.total}</span>
            </div>
            <div className="p-2 border border-neutral-100 bg-neutral-50/50 rounded-xl">
              <span className="text-[10px] text-neutral-500 block uppercase tracking-wide font-medium">Complex Joins</span>
              <span className="text-base font-bold text-neutral-800">{categoryStats.joins.completed}/{categoryStats.joins.total}</span>
            </div>
            <div className="p-2 border border-neutral-100 bg-neutral-50/50 rounded-xl">
              <span className="text-[10px] text-neutral-500 block uppercase tracking-wide font-medium">Optimization</span>
              <span className="text-base font-bold text-neutral-800">{categoryStats.optimization.completed}/{categoryStats.optimization.total}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Left Questions, Right Guide */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="main_dashboard_layout">
        
        {/* Left Column: Exercises Index (8 Cols) */}
        <div className="lg:col-span-8 space-y-6" id="exercises_panel">
          
          {/* Filters Row */}
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center bg-neutral-50 p-4 rounded-2xl border border-neutral-200">
            {/* Category selection */}
            <div className="flex flex-wrap gap-1.5" id="category_filters">
              <button 
                onClick={() => setActiveCategory('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  activeCategory === 'all' 
                    ? 'bg-indigo-600 text-white shadow-sm' 
                    : 'bg-white border border-slate-200 hover:bg-slate-100 text-slate-600'
                }`}
              >
                All Topics
              </button>
              {Object.entries(categoryStats).map(([key, value]) => {
                const Icon = value.icon;
                return (
                  <button
                    key={key}
                    onClick={() => setActiveCategory(key)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
                      activeCategory === key 
                        ? 'bg-indigo-600 text-white shadow-sm' 
                        : 'bg-white border border-slate-200 hover:bg-slate-100 text-slate-600'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {value.label}
                  </button>
                );
              })}
            </div>

            {/* Difficulty filtration */}
            <div className="flex gap-2 w-full sm:w-auto" id="difficulty_filters">
              <select
                value={difficultyFilter}
                onChange={(e) => setDifficultyFilter(e.target.value)}
                className="w-full sm:w-auto bg-white border border-neutral-200 rounded-lg text-xs font-semibold px-3 py-1.5 text-neutral-700 outline-none"
              >
                <option value="all">Any Difficulty</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
          </div>

          {/* Search Box */}
          <div className="relative" id="search_box">
            <Search className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-neutral-400" />
            <input 
              type="text"
              placeholder="Search by title, description, or standard tag (e.g. 'Dense Rank', 'LeetCode 181')..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-neutral-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl pl-11 pr-4 py-3 text-sm outline-none transition"
            />
          </div>

          {/* Questions Grid */}
          <div className="space-y-4" id="questions_list">
            {activeCategory === 'theory' ? (
              <div className="space-y-6">
                {/* Sub-tabs for Theory & Practice */}
                <div className="flex p-1 bg-slate-100 rounded-xl border border-slate-200">
                  <button
                    onClick={() => setActiveTheorySubTab('challenges')}
                    className={`flex-1 py-2.5 text-xs font-bold rounded-lg transition-all ${
                      activeTheorySubTab === 'challenges'
                        ? 'bg-white text-rose-700 shadow-sm border border-rose-100'
                        : 'text-neutral-500 hover:text-neutral-800'
                    }`}
                  >
                    Window Functions Practice (50+ Challenges)
                  </button>
                  <button
                    onClick={() => setActiveTheorySubTab('general')}
                    className={`flex-1 py-2.5 text-xs font-bold rounded-lg transition-all ${
                      activeTheorySubTab === 'general'
                        ? 'bg-white text-rose-700 shadow-sm border border-rose-100'
                        : 'text-neutral-500 hover:text-neutral-800'
                    }`}
                  >
                    Theory & Interview Q&As (40)
                  </button>
                </div>

                {activeTheorySubTab === 'challenges' ? (
                  filteredWindowProblems.length > 0 ? (
                    filteredWindowProblems.map((p) => {
                      const isExpanded = expandedWindowProblemIds[p.id];
                      return (
                        <motion.div
                          key={p.id}
                          layoutId={`window-problem-card-${p.id}`}
                          className={`p-5 rounded-2xl bg-white border transition-all duration-200 shadow-sm hover:shadow-md cursor-pointer flex flex-col justify-between ${
                            isExpanded ? 'border-rose-200 bg-rose-50/5' : 'border-neutral-200 hover:border-rose-200'
                          }`}
                          onClick={() => toggleWindowProblemExpand(p.id)}
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div className="space-y-1.5 flex-1">
                              <div className="flex items-center gap-2">
                                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border bg-rose-50 text-rose-700 border-rose-100">
                                  {p.topic}
                                </span>
                                <span className="text-[10px] font-medium text-neutral-400">
                                  Challenge {p.id}
                                </span>
                              </div>
                              <h4 className="text-sm md:text-base font-extrabold text-neutral-900 leading-snug">
                                {p.title}
                              </h4>
                              <p className="text-xs text-neutral-500 font-medium">
                                Objective: {p.objective}
                              </p>
                            </div>
                            <div className="shrink-0 p-1.5 rounded-lg bg-neutral-50 hover:bg-neutral-100 transition text-neutral-500">
                              {isExpanded ? <ChevronUp className="w-4 h-4 text-rose-600" /> : <ChevronDown className="w-4 h-4" />}
                            </div>
                          </div>

                          <AnimatePresence initial={false}>
                            {isExpanded && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="overflow-hidden"
                                onClick={(e) => e.stopPropagation()} // Prevent closing when interacting inside
                              >
                                <div className="mt-4 pt-4 border-t border-neutral-100 text-xs text-neutral-700 space-y-4 leading-relaxed">
                                  <div>
                                    <h5 className="font-bold text-neutral-800 uppercase text-[10px] tracking-wider mb-1">Challenge Prompt / Question</h5>
                                    <p className="text-neutral-600 bg-neutral-50 p-3 rounded-xl border border-neutral-100 font-sans text-xs whitespace-pre-wrap">
                                      {p.question}
                                    </p>
                                  </div>
                                  <div>
                                    <h5 className="font-bold text-neutral-800 uppercase text-[10px] tracking-wider mb-1">Reference Solution</h5>
                                    {renderAnswer("```sql\n" + p.solution + "\n```")}
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      );
                    })
                  ) : (
                    <div className="p-12 text-center border border-dashed border-neutral-300 rounded-2xl bg-neutral-50/50">
                      <Search className="w-8 h-8 text-neutral-400 mx-auto mb-3" />
                      <h5 className="font-bold text-neutral-800 text-sm">No Window Function challenges match search</h5>
                      <p className="text-xs text-neutral-500 mt-1">Try searching for keywords like "dense_rank", "cume_dist", or "lead".</p>
                    </div>
                  )
                ) : (
                  filteredTheoryQuestions.length > 0 ? (
                    filteredTheoryQuestions.map((q) => {
                      const isExpanded = expandedTheoryIds[q.id];
                      return (
                        <motion.div
                          key={q.id}
                          layoutId={`theory-card-${q.id}`}
                          className={`p-5 rounded-2xl bg-white border transition-all duration-200 shadow-sm hover:shadow-md cursor-pointer flex flex-col justify-between ${
                            isExpanded ? 'border-rose-200 bg-rose-50/5' : 'border-neutral-200 hover:border-rose-200'
                          }`}
                          onClick={() => toggleTheoryExpand(q.id)}
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div className="space-y-1.5 flex-1">
                              <div className="flex items-center gap-2">
                                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border bg-rose-50 text-rose-700 border-rose-100">
                                  {q.topic}
                                </span>
                                <span className="text-[10px] font-medium text-neutral-400">
                                  Interview Q&A
                                </span>
                              </div>
                              <h4 className="text-sm md:text-base font-extrabold text-neutral-900 leading-snug">
                                {q.question}
                              </h4>
                            </div>
                            <div className="shrink-0 p-1.5 rounded-lg bg-neutral-50 hover:bg-neutral-100 transition text-neutral-500">
                              {isExpanded ? <ChevronUp className="w-4 h-4 text-rose-600" /> : <ChevronDown className="w-4 h-4" />}
                            </div>
                          </div>

                          <AnimatePresence initial={false}>
                            {isExpanded && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="overflow-hidden"
                                onClick={(e) => e.stopPropagation()} // Prevent closing when interacting inside answer
                              >
                                <div className="mt-4 pt-4 border-t border-neutral-100 text-xs text-neutral-700 space-y-3 leading-relaxed">
                                  {renderAnswer(q.answer)}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      );
                    })
                  ) : (
                    <div className="p-12 text-center border border-dashed border-neutral-300 rounded-2xl bg-neutral-50/50">
                      <Search className="w-8 h-8 text-neutral-400 mx-auto mb-3" />
                      <h5 className="font-bold text-neutral-800 text-sm">No theoretical answers match search criteria</h5>
                      <p className="text-xs text-neutral-500 mt-1">Try searching for keywords like "salary", "join", "index", or "ACID".</p>
                    </div>
                  )
                )}
              </div>
            ) : filteredQuestions.length > 0 ? (
              filteredQuestions.map((question: Question) => {
                const isCompleted = progress.completedIds.includes(question.id);
                
                let diffBadgeColor = 'bg-emerald-50 text-emerald-700 border-emerald-100';
                if (question.difficulty === 'Medium') diffBadgeColor = 'bg-amber-50 text-amber-700 border-amber-100';
                if (question.difficulty === 'Hard') diffBadgeColor = 'bg-rose-50 text-rose-700 border-rose-100';

                return (
                  <motion.div
                    key={question.id}
                    layoutId={`question-card-${question.id}`}
                    className={`p-5 rounded-2xl bg-white border transition-all duration-200 shadow-sm hover:shadow-md flex flex-col justify-between ${
                      isCompleted ? 'border-emerald-200 bg-emerald-50/5' : 'border-neutral-200'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      {/* Left: Info */}
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${diffBadgeColor}`}>
                            {question.difficulty}
                          </span>
                          <span className="text-[10px] font-medium text-neutral-500 bg-neutral-100 px-2 py-0.5 rounded border border-neutral-200">
                            {categoryStats[question.category]?.label || question.category}
                          </span>
                          <span className="text-[10px] font-semibold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
                            +{question.xp} XP
                          </span>
                        </div>
                        <h4 className="text-base font-bold text-neutral-900 flex items-center gap-2">
                          {question.title}
                          {isCompleted && <CheckCircle2 className="w-4 h-4 text-emerald-500 fill-emerald-50" />}
                        </h4>
                        <p className="text-xs text-neutral-500 leading-relaxed max-w-2xl">
                          {question.description}
                        </p>
                      </div>

                      {/* Right: Action Button */}
                      <div className="sm:self-center">
                        <button
                          onClick={() => onSelectQuestion(question.id)}
                          className={`w-full sm:w-auto px-4 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                            isCompleted 
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                              : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:scale-[1.01] shadow-sm'
                          }`}
                        >
                          {isCompleted ? 'Retry Practice' : 'Start Challenge'}
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Bottom: Tags */}
                    <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-neutral-100">
                      {question.tags.map((tag, idx) => (
                        <span key={idx} className="text-[10px] bg-neutral-50 border border-neutral-100 text-neutral-500 px-2 py-0.5 rounded-full font-mono">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                );
              })
            ) : (
              <div className="p-12 text-center border border-dashed border-neutral-300 rounded-2xl bg-neutral-50/50">
                <SlidersHorizontal className="w-8 h-8 text-neutral-400 mx-auto mb-3" />
                <h5 className="font-bold text-neutral-800 text-sm">No exercises match filters</h5>
                <p className="text-xs text-neutral-500 mt-1">Try adjusting your topic selection, difficulty filter, or search query.</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Concept Guides & Cheat Sheets (4 Cols) */}
        <div className="lg:col-span-4 space-y-6" id="guides_panel">
          <div className="bg-white border border-neutral-200 rounded-2xl shadow-sm overflow-hidden p-6">
            <div className="flex items-center gap-2 pb-4 border-b border-neutral-100">
              <BookOpen className="w-5 h-5 text-indigo-600" />
              <h3 className="font-extrabold text-neutral-950 text-sm tracking-tight">Advanced SQL Reference</h3>
            </div>

            {/* Selector tabs */}
            <div className="flex gap-1 bg-neutral-100 p-1 rounded-lg mt-4 text-[11px] font-semibold">
              <button 
                onClick={() => setSelectedTopicGuide('window')}
                className={`flex-1 py-1.5 text-center rounded transition ${
                  selectedTopicGuide === 'window' ? 'bg-white text-neutral-900 shadow-sm' : 'text-neutral-500 hover:text-neutral-900'
                }`}
              >
                Window
              </button>
              <button 
                onClick={() => setSelectedTopicGuide('ctes')}
                className={`flex-1 py-1.5 text-center rounded transition ${
                  selectedTopicGuide === 'ctes' ? 'bg-white text-neutral-900 shadow-sm' : 'text-neutral-500 hover:text-neutral-900'
                }`}
              >
                CTEs
              </button>
              <button 
                onClick={() => setSelectedTopicGuide('tuning')}
                className={`flex-1 py-1.5 text-center rounded transition ${
                  selectedTopicGuide === 'tuning' ? 'bg-white text-neutral-900 shadow-sm' : 'text-neutral-500 hover:text-neutral-900'
                }`}
              >
                Tuning
              </button>
            </div>

            {/* Guides Panel Content */}
            <div className="mt-4 text-xs space-y-4 leading-relaxed text-neutral-600">
              {selectedTopicGuide === 'window' && (
                <div className="space-y-3">
                  <div className="p-2.5 bg-blue-50/50 border border-blue-100 rounded-lg">
                    <p className="font-bold text-blue-800">1. ROW_NUMBER() vs RANK()</p>
                    <p className="text-[11px] text-neutral-500 mt-1">
                      <strong>ROW_NUMBER</strong> returns a strict sequential integer (e.g., 1, 2, 3, 4).<br />
                      <strong>RANK</strong> assigns duplicates the same value, then skips (e.g., 1, 2, 2, 4).<br />
                      <strong>DENSE_RANK</strong> assigns duplicates the same value without skipping (e.g., 1, 2, 2, 3).
                    </p>
                  </div>
                  <div className="p-2.5 bg-indigo-50/50 border border-indigo-100 rounded-lg">
                    <p className="font-bold text-indigo-800">2. LAG() and LEAD()</p>
                    <p className="text-[11px] text-neutral-500 mt-1">
                      Provides access to a row at a given physical offset prior to or succeeding that position.
                    </p>
                    <code className="block bg-neutral-950 text-white rounded p-1.5 font-mono text-[9px] mt-1.5 overflow-x-auto">
                      LAG(amount, 1) OVER (PARTITION BY customer ORDER BY date)
                    </code>
                  </div>
                  <div className="p-2.5 bg-neutral-50 border border-neutral-100 rounded-lg">
                    <p className="font-bold text-neutral-800">3. Window Frame Sliding</p>
                    <p className="text-[11px] text-neutral-500 mt-1">
                      Specify running boundaries using <code className="font-mono bg-neutral-100 px-1 py-0.5">ROWS BETWEEN</code> syntax:
                    </p>
                    <code className="block bg-neutral-950 text-white rounded p-1.5 font-mono text-[9px] mt-1.5">
                      SUM(amount) OVER (ORDER BY date ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)
                    </code>
                  </div>
                </div>
              )}

              {selectedTopicGuide === 'ctes' && (
                <div className="space-y-3">
                  <p className="text-[11px] text-neutral-500">
                    Common Table Expressions (CTEs) are temporary result sets defined within the execution scope of a single query.
                  </p>
                  <div className="p-2.5 bg-purple-50/50 border border-purple-100 rounded-lg">
                    <p className="font-bold text-purple-800">Multi-CTE Chaining</p>
                    <p className="text-[11px] text-neutral-500 mt-1">
                      You can define multiple comma-separated CTE blocks to isolate sequential step operations.
                    </p>
                    <code className="block bg-neutral-950 text-white rounded p-1.5 font-mono text-[9px] mt-1.5 overflow-x-auto">
                      WITH FirstAggregate AS (...),<br />
                      SecondFilter AS (SELECT * FROM FirstAggregate ...)<br />
                      SELECT * FROM SecondFilter;
                    </code>
                  </div>
                  <div className="p-2.5 bg-pink-50/50 border border-pink-100 rounded-lg">
                    <p className="font-bold text-pink-800">Why prefer CTEs over nested subqueries?</p>
                    <p className="text-[11px] text-neutral-500 mt-1">
                      - Improved readability and documentation.<br />
                      - Bypasses repeating aggregate tables inside deep WHERE clauses.<br />
                      - Enables self-referencing hierarchical graph lookups.
                    </p>
                  </div>
                </div>
              )}

              {selectedTopicGuide === 'tuning' && (
                <div className="space-y-3">
                  <div className="p-2.5 bg-amber-50/50 border border-amber-100 rounded-lg">
                    <p className="font-bold text-amber-800">Avoid Correlated Subqueries</p>
                    <p className="text-[11px] text-neutral-500 mt-1">
                      Correlated subqueries in select lists can lead to quadratic <strong>O(N²)</strong> runtimes because they invoke table scans for every outer row. Opt for window functions or pre-aggregated joins.
                    </p>
                  </div>
                  <div className="p-2.5 bg-orange-50/50 border border-orange-100 rounded-lg">
                    <p className="font-bold text-orange-800">Optimal De-duplication</p>
                    <p className="text-[11px] text-neutral-500 mt-1">
                      Instead of using complex aggregate <code className="font-mono">MIN()</code> groupings that require massive self-joins, leverage <code className="font-mono">ROW_NUMBER()</code> inside a sub-CTE to isolate target records cleanly.
                    </p>
                  </div>
                  <div className="p-2.5 bg-neutral-50 border border-neutral-100 rounded-lg">
                    <p className="font-bold text-neutral-800">Anti-Join Patterns</p>
                    <p className="text-[11px] text-neutral-500 mt-1">
                      Using <code className="font-mono">LEFT JOIN ... WHERE joined.id IS NULL</code> is often cleaner and easier for engines to optimize than massive <code className="font-mono">NOT IN (SELECT ...)</code> arrays which might fail entirely on NULL variables.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Practice Window Functions Website Banner */}
          <div className="bg-gradient-to-br from-neutral-900 to-indigo-950 border border-neutral-800 rounded-2xl p-6 text-white space-y-4 shadow-md">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-indigo-400" />
              <h4 className="font-extrabold text-sm tracking-tight text-white">Practicewindowfunctions.com</h4>
            </div>
            <p className="text-[11px] text-neutral-400 leading-relaxed">
              We have fully analyzed and simulated the exercises from this resource! Practice the exact question schemas right in this app. The database contains standard configurations covering cumulative metrics, ranking tertiles, and chronological step offsets.
            </p>
            <div className="pt-2 border-t border-neutral-800 text-[10px] text-neutral-500 font-medium">
              Source validation: 100% Client-Side SQLite/AlaSQL Fidelity.
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
