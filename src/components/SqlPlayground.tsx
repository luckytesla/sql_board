import React, { useState, useEffect } from 'react';
import { Question, QueryResult, ValidationResult } from '../types';
import { executeQuery, validateQuery } from '../lib/sqlEngine';
import { TABLE_SCHEMAS, SEED_DATA } from '../data/dbData';
import { 
  ArrowLeft, 
  Play, 
  CheckCircle2, 
  XCircle, 
  Database, 
  Eye, 
  HelpCircle, 
  Code, 
  Lightbulb, 
  BookOpen, 
  Award, 
  Sparkles, 
  RefreshCw, 
  Check, 
  ChevronRight,
  Info,
  Layers,
  ChevronDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SqlPlaygroundProps {
  question: Question;
  draftQuery: string;
  onUpdateDraft: (query: string) => void;
  onComplete: (xp: number) => void;
  onBackToDashboard: () => void;
  isCompletedBefore: boolean;
}

export default function SqlPlayground({
  question,
  draftQuery,
  onUpdateDraft,
  onComplete,
  onBackToDashboard,
  isCompletedBefore
}: SqlPlaygroundProps) {
  
  // Editor and navigation state
  const [query, setQuery] = useState(draftQuery || question.initialQuery);
  const [activeTab, setActiveTab] = useState<'prompt' | 'schema' | 'solution'>('prompt');
  const [activeResultTab, setActiveResultTab] = useState<'user' | 'expected' | 'feedback'>('user');
  
  // Database execution states
  const [userResult, setUserResult] = useState<QueryResult | null>(null);
  const [expectedResult, setExpectedResult] = useState<QueryResult | null>(null);
  const [validation, setValidation] = useState<ValidationResult | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [isValidating, setIsValidating] = useState(false);

  // Hints tracker
  const [visibleHintsCount, setVisibleHintsCount] = useState<number>(0);
  const [showSolutionDirectly, setShowSolutionDirectly] = useState(false);

  // Table Data Preview Modal State
  const [previewTable, setPreviewTable] = useState<string | null>(null);
  const [previewData, setPreviewData] = useState<any[] | null>(null);

  // Synchronization with selected question changes
  useEffect(() => {
    setQuery(draftQuery || question.initialQuery);
    setUserResult(null);
    setExpectedResult(null);
    setValidation(null);
    setVisibleHintsCount(0);
    setShowSolutionDirectly(false);
    setActiveTab('prompt');
    setActiveResultTab('user');
  }, [question, draftQuery]);

  // Keep draft updated
  const handleQueryChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setQuery(val);
    onUpdateDraft(val);
  };

  // Run Query: executes user's custom SQL
  const handleRunQuery = () => {
    setIsRunning(true);
    // Add small artificial delays for visual feedback
    setTimeout(() => {
      const res = executeQuery(query, question.expectedTables);
      setUserResult(res);
      setActiveResultTab('user');
      setIsRunning(false);
    }, 150);
  };

  // Validate Query: executes both user & reference query and compares outputs
  const handleValidateQuery = () => {
    setIsValidating(true);
    setTimeout(() => {
      // 1. Validate
      const valResult = validateQuery(query, question.solutionQuery, question.expectedTables);
      setValidation(valResult);

      // 2. Fetch expected result for display
      const expRes = executeQuery(question.solutionQuery, question.expectedTables);
      setExpectedResult(expRes);

      // 3. Fetch user result
      const usrRes = executeQuery(query, question.expectedTables);
      setUserResult(usrRes);

      // 4. Update tab
      setActiveResultTab('feedback');
      setIsValidating(false);

      // 5. If passed, trigger parent completion
      if (valResult.passed) {
        onComplete(question.xp);
      }
    }, 300);
  };

  // Restores standard initial query placeholder
  const handleResetQuery = () => {
    if (confirm('Are you sure you want to discard your changes and reset to the initial query template?')) {
      setQuery(question.initialQuery);
      onUpdateDraft(question.initialQuery);
    }
  };

  // Opens a drawer with raw database rows for practitioner reference
  const handlePreviewTable = (tableName: string) => {
    const data = SEED_DATA[tableName];
    if (data) {
      setPreviewTable(tableName);
      setPreviewData(data);
    }
  };

  // Show a hint
  const handleShowHint = () => {
    if (visibleHintsCount < question.hints.length) {
      setVisibleHintsCount(prev => prev + 1);
    }
  };

  // Formatting helper for rendering query result tables
  const renderResultTable = (cols: string[], rows: any[]) => {
    if (!cols || cols.length === 0) {
      return (
        <div className="p-8 text-center text-xs text-slate-500 font-medium">
          Query returned success but produced 0 columns/rows.
        </div>
      );
    }

    return (
      <div className="overflow-x-auto border border-slate-200 rounded-xl" id="result_table_wrapper">
        <table className="min-w-full divide-y divide-slate-200 text-xs font-mono">
          <thead className="bg-slate-50 text-slate-600 font-bold">
            <tr>
              <th className="px-3 py-2.5 text-left border-r border-slate-200 w-12 text-center text-slate-400">#</th>
              {cols.map((col, idx) => (
                <th key={idx} className="px-4 py-2.5 text-left border-r border-slate-200 font-bold uppercase tracking-wider">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white text-slate-700">
            {rows.map((row, rowIdx) => (
              <tr key={rowIdx} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-3 py-2 text-center border-r border-slate-100 text-slate-400 font-sans">
                  {rowIdx + 1}
                </td>
                {cols.map((col, colIdx) => {
                  let cellVal = row[col];
                  if (cellVal === null || cellVal === undefined) {
                    cellVal = <span className="text-slate-400 italic font-sans text-[10px]">NULL</span>;
                  } else if (typeof cellVal === 'number') {
                    // format decimals nicely
                    cellVal = Number.isInteger(cellVal) ? cellVal : cellVal.toFixed(2);
                  }
                  return (
                    <td key={colIdx} className="px-4 py-2 border-r border-slate-100 whitespace-nowrap">
                      {cellVal}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  // Derived columns to display line numbers in editor
  const lineNumbers = query.split('\n').map((_, index) => index + 1);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch" id="sql_playground">
      
      {/* LEFT PANEL: Task Prompts, Schemas, Hints (5 Cols) */}
      <div className="lg:col-span-5 flex flex-col justify-between space-y-6" id="playground_left_panel">
        
        <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden flex flex-col h-full">
          
          {/* Header Bar */}
          <div className="p-4 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
            <button 
              onClick={onBackToDashboard}
              className="flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white transition"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Dashboard
            </button>
            <div className="flex items-center gap-2">
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                question.difficulty === 'Easy' ? 'bg-emerald-500/20 text-emerald-400' :
                question.difficulty === 'Medium' ? 'bg-amber-500/20 text-amber-400' : 'bg-rose-500/20 text-rose-400'
              }`}>
                {question.difficulty}
              </span>
              <span className="text-[10px] font-bold bg-slate-850 border border-slate-700 text-indigo-400 px-2.5 py-0.5 rounded-full">
                +{question.xp} XP
              </span>
            </div>
          </div>

          {/* Question title banner */}
          <div className="p-6 border-b border-slate-100 space-y-2">
            <h2 className="text-xl font-extrabold text-slate-950 tracking-tight">{question.title}</h2>
            <p className="text-xs text-slate-500 leading-relaxed">{question.description}</p>
          </div>

          {/* Tab Selector */}
          <div className="flex bg-slate-50 border-b border-slate-100 text-xs font-bold text-slate-500">
            <button 
              onClick={() => setActiveTab('prompt')}
              className={`flex-1 py-3 text-center border-b-2 transition ${
                activeTab === 'prompt' 
                  ? 'border-indigo-600 text-indigo-600 bg-white' 
                  : 'border-transparent hover:text-slate-900'
              }`}
            >
              Instructions
            </button>
            <button 
              onClick={() => setActiveTab('schema')}
              className={`flex-1 py-3 text-center border-b-2 transition ${
                activeTab === 'schema' 
                  ? 'border-indigo-600 text-indigo-600 bg-white' 
                  : 'border-transparent hover:text-slate-900'
              }`}
            >
              Schema Explorer
            </button>
            <button 
              onClick={() => setActiveTab('solution')}
              className={`flex-1 py-3 text-center border-b-2 transition ${
                activeTab === 'solution' 
                  ? 'border-indigo-600 text-indigo-600 bg-white' 
                  : 'border-transparent hover:text-slate-900'
              }`}
            >
              Hints & Solution
            </button>
          </div>

          {/* Tab Contents */}
          <div className="p-6 overflow-y-auto flex-1 min-h-[400px] max-h-[550px] leading-relaxed text-sm text-slate-700 space-y-4">
            
            {/* Tab: Instructions */}
            {activeTab === 'prompt' && (
              <div className="space-y-4" id="instructions_tab">
                <div className="prose prose-slate text-xs text-slate-600 space-y-3">
                  {/* Clean custom rendering for prompts */}
                  {question.prompt.split('\n\n').map((paragraph, idx) => {
                    if (paragraph.startsWith('**Note**:') || paragraph.startsWith('Note:')) {
                      return (
                        <div key={idx} className="p-3 bg-indigo-50 border border-indigo-100 rounded-xl text-indigo-950 space-y-1 mt-3">
                          <p className="font-bold text-indigo-800 text-[11px] uppercase tracking-wider flex items-center gap-1.5">
                            <Info className="w-3.5 h-3.5" /> Note
                          </p>
                          <p className="text-[11px] leading-relaxed font-sans">{paragraph.replace(/^\*\*Note\*\*:\s*/, '')}</p>
                        </div>
                      );
                    }
                    if (paragraph.startsWith('1.') || paragraph.startsWith('-')) {
                      return (
                        <ul key={idx} className="list-disc pl-5 space-y-1.5 text-xs text-slate-600">
                          {paragraph.split('\n').map((li, liIdx) => (
                            <li key={liIdx}>{li.replace(/^[\d.-]\s*/, '')}</li>
                          ))}
                        </ul>
                      );
                    }
                    return (
                      <p key={idx} className="text-slate-700 leading-relaxed text-xs">
                        {paragraph}
                      </p>
                    );
                  })}
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-2">
                  <p className="text-xs font-semibold text-slate-500">Related Tables:</p>
                  <div className="flex flex-wrap gap-2">
                    {question.schema.map((tblName, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setActiveTab('schema');
                        }}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 transition"
                      >
                        <Database className="w-3.5 h-3.5 text-slate-500" />
                        {tblName}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Tab: Schema Explorer */}
            {activeTab === 'schema' && (
              <div className="space-y-6 text-xs" id="schema_tab">
                <p className="text-slate-500 leading-relaxed text-[11px]">
                  These are the database tables loaded for this challenge. Click <strong>Preview Data</strong> on any table to inspect its raw rows!
                </p>
                
                {TABLE_SCHEMAS.filter(t => question.schema.includes(t.name)).map((tbl, tblIdx) => (
                  <div key={tblIdx} className="border border-slate-200 rounded-xl overflow-hidden shadow-xs">
                    {/* Header */}
                    <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <Database className="w-4 h-4 text-indigo-600" />
                        <span className="font-bold text-slate-900 font-mono text-xs">{tbl.name}</span>
                      </div>
                      <button
                        onClick={() => handlePreviewTable(tbl.name)}
                        className="px-2.5 py-1 text-[10px] bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-semibold rounded flex items-center gap-1 transition animate-none"
                      >
                        <Eye className="w-3 h-3 text-slate-500" />
                        Preview Data
                      </button>
                    </div>

                    {/* Columns Details */}
                    <div className="divide-y divide-slate-100 bg-white">
                      {tbl.columns.map((col, colIdx) => (
                        <div key={colIdx} className="px-4 py-2.5 flex items-start justify-between gap-4 hover:bg-slate-50/50 transition">
                          <div className="space-y-0.5">
                            <span className="font-bold text-slate-800 font-mono text-xs">{col.name}</span>
                            <span className="text-[10px] text-slate-500 block leading-relaxed">{col.description}</span>
                          </div>
                          <span className="text-[10px] bg-slate-100 border border-slate-200 font-mono font-bold text-slate-600 px-1.5 py-0.5 rounded">
                            {col.type}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Tab: Hints & Solution */}
            {activeTab === 'solution' && (
              <div className="space-y-5 text-xs" id="hints_solution_tab">
                {/* Hints section */}
                <div className="space-y-3">
                  <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wide flex items-center gap-1.5">
                    <Lightbulb className="w-4 h-4 text-amber-500" /> Incremental Hints
                  </h4>
                  
                  {question.hints.map((hint, idx) => (
                    <div key={idx}>
                      {idx < visibleHintsCount ? (
                        <div className="p-3 bg-amber-50/50 border border-amber-100 text-slate-700 rounded-xl leading-relaxed flex items-start gap-2 animate-fade-in">
                          <span className="font-bold text-amber-700 mt-0.5 font-mono">#{idx+1}</span>
                          <p>{hint}</p>
                        </div>
                      ) : (
                        idx === visibleHintsCount && (
                          <button
                            onClick={handleShowHint}
                            className="w-full text-left p-3 border border-dashed border-slate-300 rounded-xl text-slate-500 hover:text-indigo-600 hover:border-indigo-300 hover:bg-indigo-50/20 font-medium transition flex items-center justify-between"
                          >
                            <span>Unlock Hint {idx + 1}</span>
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        )
                      )}
                    </div>
                  ))}
                </div>

                {/* Solution Reveal section */}
                <div className="pt-4 border-t border-slate-200 space-y-4">
                  <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wide flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-indigo-600" /> Reference Solution
                  </h4>

                  {isCompletedBefore || showSolutionDirectly ? (
                    <div className="space-y-3 animate-fade-in">
                      <div className="relative">
                        <pre className="bg-slate-950 text-emerald-400 p-4 rounded-xl font-mono text-[10px] overflow-x-auto border border-slate-800 select-all leading-relaxed whitespace-pre-wrap">
                          {question.solutionQuery}
                        </pre>
                        <span className="absolute top-2 right-2 text-[9px] bg-slate-800 text-slate-400 font-bold px-1.5 py-0.5 rounded uppercase font-mono border border-slate-700">
                          SQL Solution
                        </span>
                      </div>
                      
                      <div className="p-3 bg-indigo-50 rounded-xl border border-indigo-100">
                        <p className="font-semibold text-indigo-900 text-[11px] mb-1">Detailed Explanation:</p>
                        <p className="text-[11px] text-slate-700 leading-relaxed">{question.explanation}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="p-5 text-center bg-slate-50 rounded-xl border border-dashed border-slate-200">
                      <p className="text-slate-500 text-xs leading-relaxed">
                        The reference query and structural explanation will unlock automatically upon successfully solving this challenge.
                      </p>
                      <button
                        onClick={() => {
                          if (confirm('Unlocking the solution directly will bypass the challenge completion rewards. Are you sure you want to reveal the answer?')) {
                            setShowSolutionDirectly(true);
                          }
                        }}
                        className="mt-3 text-xs font-bold text-indigo-600 hover:text-indigo-800 hover:underline transition font-sans"
                      >
                        Reveal Solution Anyway
                      </button>
                    </div>
                  )}
                </div>

              </div>
            )}

          </div>

        </div>

      </div>

      {/* RIGHT PANEL: SQL IDE, Code Editor & Outputs (7 Cols) */}
      <div className="lg:col-span-7 flex flex-col justify-between space-y-6" id="playground_right_panel">
        
        {/* IDE Layout Box */}
        <div className="bg-slate-950 text-slate-300 rounded-2xl shadow-xl border border-slate-800 overflow-hidden flex flex-col h-[400px]">
          
          {/* Header toolbar */}
          <div className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Code className="w-4 h-4 text-indigo-400" />
              <span className="text-xs font-bold font-mono text-slate-100">Interactive Editor (Standard SQL)</span>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={handleResetQuery}
                title="Reset query template"
                className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={handleRunQuery}
                disabled={isRunning || isValidating}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-xs font-bold text-white rounded-lg flex items-center gap-1.5 transition cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400" />
                {isRunning ? 'Running...' : 'Run Query'}
              </button>

              <button
                onClick={handleValidateQuery}
                disabled={isRunning || isValidating}
                className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-xs font-bold text-white rounded-lg flex items-center gap-1.5 transition shadow-sm hover:scale-[1.02] cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" />
                {isValidating ? 'Checking...' : 'Submit Answer'}
              </button>
            </div>
          </div>

          {/* Code area with lines */}
          <div className="flex-1 flex font-mono text-xs overflow-hidden" id="editor_main_box">
            {/* Left lines gutter */}
            <div className="w-10 bg-slate-900 border-r border-slate-850 py-4 text-right pr-2 text-slate-600 select-none font-mono">
              {lineNumbers.map(ln => (
                <div key={ln} className="h-5 leading-5">{ln}</div>
              ))}
            </div>
            {/* Editor Textarea */}
            <textarea
              value={query}
              onChange={handleQueryChange}
              spellCheck={false}
              className="flex-1 bg-slate-950 text-slate-200 p-4 font-mono text-xs focus:outline-none resize-none leading-5 h-full overflow-y-auto select-text caret-indigo-500"
              style={{ tabSize: 2 }}
            />
          </div>

        </div>

        {/* OUTPUT PANEL: Tabs for User Result, Expected, Feedback */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden flex flex-col min-h-[300px]">
          
          {/* Tabs */}
          <div className="flex bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-500">
            <button
              onClick={() => setActiveResultTab('user')}
              className={`px-4 py-3 border-b-2 flex items-center gap-1.5 transition cursor-pointer ${
                activeResultTab === 'user' 
                  ? 'border-indigo-600 text-indigo-600 bg-white' 
                  : 'border-transparent hover:text-slate-900'
              }`}
            >
              Your Query Output
              {userResult && (
                <span className={`w-1.5 h-1.5 rounded-full ${userResult.success ? 'bg-emerald-500' : 'bg-rose-500'}`} />
              )}
            </button>

            <button
              onClick={() => setActiveResultTab('expected')}
              className={`px-4 py-3 border-b-2 flex items-center gap-1.5 transition cursor-pointer ${
                activeResultTab === 'expected' 
                  ? 'border-indigo-600 text-indigo-600 bg-white' 
                  : 'border-transparent hover:text-slate-900'
              }`}
            >
              Expected Output
            </button>

            <button
              onClick={() => setActiveResultTab('feedback')}
              className={`px-4 py-3 border-b-2 flex items-center gap-1.5 transition cursor-pointer ${
                activeResultTab === 'feedback' 
                  ? 'border-indigo-600 text-indigo-600 bg-white' 
                  : 'border-transparent hover:text-slate-900'
              }`}
            >
              Submission Evaluation
              {validation && (
                <span className={`w-1.5 h-1.5 rounded-full ${validation.passed ? 'bg-emerald-500' : 'bg-rose-500'}`} />
              )}
            </button>
          </div>

          {/* Results Area */}
          <div className="p-5 flex-1 overflow-y-auto min-h-[220px] max-h-[350px]">
            
            {/* View: Your Output */}
            {activeResultTab === 'user' && (
              <div id="user_output_tab">
                {userResult ? (
                  userResult.success ? (
                    <div className="space-y-3">
                      <div className="flex justify-between items-center text-xs font-semibold text-slate-500 bg-slate-50 px-3 py-1.5 rounded-lg">
                        <span>Status: Query completed successfully</span>
                        <span>Row Count: {userResult.rowCount} rows</span>
                      </div>
                      {renderResultTable(userResult.columns, userResult.rows)}
                    </div>
                  ) : (
                    <div className="p-4 bg-rose-50 border border-rose-200 text-rose-855 rounded-xl font-mono text-xs flex gap-2">
                      <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                      <div>
                        <p className="font-bold text-rose-950">SQL Execution Failed</p>
                        <p className="mt-1 text-[11px] leading-relaxed text-rose-800">{userResult.error}</p>
                      </div>
                    </div>
                  )
                ) : (
                  <div className="p-12 text-center text-slate-400 text-xs">
                    <Play className="w-6 h-6 mx-auto text-slate-300 mb-2" />
                    Write your query above and click <strong className="text-slate-600">Run Query</strong> to execute it.
                  </div>
                )}
              </div>
            )}

            {/* View: Expected Output */}
            {activeResultTab === 'expected' && (
              <div id="expected_output_tab">
                {expectedResult ? (
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-xs font-semibold text-slate-500 bg-slate-50 px-3 py-1.5 rounded-lg">
                      <span>Status: Reference dataset</span>
                      <span>Expected Count: {expectedResult.rowCount} rows</span>
                    </div>
                    {renderResultTable(expectedResult.columns, expectedResult.rows)}
                  </div>
                ) : (
                  <div className="p-12 text-center text-slate-400 text-xs">
                    <Eye className="w-6 h-6 mx-auto text-slate-300 mb-2" />
                    Expected outputs will populate once you test or submit the query.
                  </div>
                )}
              </div>
            )}

            {/* View: Submission Evaluation Feedback */}
            {activeResultTab === 'feedback' && (
              <div id="feedback_output_tab">
                {validation ? (
                  validation.passed ? (
                    <div className="p-6 bg-emerald-50 border border-emerald-200 text-emerald-950 rounded-2xl space-y-4 animate-fade-in" id="success_panel">
                      <div className="flex items-center gap-3">
                        <CheckCircle2 className="w-8 h-8 text-emerald-600 fill-emerald-100 shrink-0" />
                        <div>
                          <h4 className="text-sm font-extrabold text-emerald-900">Evaluation Passed!</h4>
                          <p className="text-xs text-emerald-800 font-medium">Your output matched the target reference dataset perfectly.</p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 bg-white/70 border border-emerald-100 p-3 rounded-xl text-xs">
                        <div className="flex items-center gap-1.5 text-slate-700">
                          <Award className="w-4.5 h-4.5 text-indigo-600" />
                          <span>Awarded <strong>+{question.xp} XP</strong></span>
                        </div>
                        <div className="flex items-center gap-1.5 text-slate-700">
                          <Sparkles className="w-4.5 h-4.5 text-amber-500" />
                          <span>Challenge Status: <strong>Solved</strong></span>
                        </div>
                      </div>

                      <p className="text-[11px] text-emerald-800 leading-relaxed">
                        To see our engineering team's official write-up, query structure tips, and solution code, check the <strong>Hints & Solution</strong> tab in the left panel!
                      </p>

                      <div className="pt-2">
                        <button
                          onClick={onBackToDashboard}
                          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs transition"
                        >
                          Next Challenge
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="p-6 bg-rose-50 border border-rose-200 text-rose-950 rounded-2xl space-y-4 animate-fade-in" id="failure_panel">
                      <div className="flex items-start gap-3">
                        <XCircle className="w-8 h-8 text-rose-600 shrink-0 mt-0.5" />
                        <div>
                          <h4 className="text-sm font-extrabold text-rose-950">Evaluation Failed</h4>
                          <p className="text-xs text-rose-800 leading-relaxed mt-1 font-mono bg-white/50 border border-rose-100 p-2 rounded-lg">
                            {validation.message}
                          </p>
                        </div>
                      </div>

                      <p className="text-[11px] text-rose-800 leading-relaxed">
                        <strong>Debugging Tips</strong>:<br />
                        1. Look at the expected columns and rows in the <strong>Expected Output</strong> tab.<br />
                        2. Verify column names, row sequences, or mathematical rounding.<br />
                        3. Click on the <strong>Hints</strong> tab for step-by-step query-writing assistance.
                      </p>
                    </div>
                  )
                ) : (
                  <div className="p-12 text-center text-slate-400 text-xs">
                    <CheckCircle2 className="w-6 h-6 mx-auto text-slate-300 mb-2" />
                    Click <strong className="text-indigo-600">Submit Answer</strong> to validate your query schema and rows.
                  </div>
                )}
              </div>
            )}

          </div>

        </div>

      </div>

      {/* MODAL / DRAWER: Table Data Preview Drawer */}
      <AnimatePresence>
        {previewTable && previewData && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-xs select-text">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full border border-slate-200 overflow-hidden flex flex-col max-h-[85vh]"
              id="data_preview_modal"
            >
              <div className="px-6 py-4 bg-slate-900 text-white flex justify-between items-center border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <Database className="w-5 h-5 text-indigo-400" />
                  <h3 className="font-extrabold text-sm tracking-tight">
                    Data Preview: <span className="font-mono text-emerald-400">{previewTable}</span>
                  </h3>
                </div>
                <button
                  onClick={() => {
                    setPreviewTable(null);
                    setPreviewData(null);
                  }}
                  className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition font-bold"
                >
                  ✕
                </button>
              </div>

              <div className="p-6 overflow-y-auto flex-1">
                <p className="text-xs text-slate-500 mb-4">
                  Showing all matching sample rows currently seeded in the temporary sandbox environment for <code className="font-mono bg-slate-100 px-1 py-0.5 rounded text-slate-800">{previewTable}</code>:
                </p>
                {renderResultTable(Object.keys(previewData[0] || {}), previewData)}
              </div>

              <div className="p-4 bg-slate-50 border-t border-slate-200 text-right">
                <button
                  onClick={() => {
                    setPreviewTable(null);
                    setPreviewData(null);
                  }}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition"
                >
                  Close Preview
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
