import React, { useState, useEffect } from 'react';
import { EXERCISES } from './data/exercises';
import { evaluateExercise, parseRailsRoutes } from './engine/routeEvaluator';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { CodeEditor } from './components/CodeEditor';
import { TestResults } from './components/TestResults';
import { RouteInspector } from './components/RouteInspector';
import { ApiDocsModal } from './components/ApiDocsModal';
import { CertificateModal } from './components/CertificateModal';
import { Code2, Route as RouteIcon } from 'lucide-react';

const LOCAL_STORAGE_CODE_KEY = 'rails_routeslings_user_codes_v2';
const LOCAL_STORAGE_COMPLETED_KEY = 'rails_routeslings_completed_v2';

const DIFFICULTY_CONFIG = {
  'Iniciante':    { color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/25' },
  'Intermediário':{ color: 'text-amber-400',   bg: 'bg-amber-500/10',   border: 'border-amber-500/25' },
  'Avançado':     { color: 'text-rose-400',     bg: 'bg-rose-500/10',     border: 'border-rose-500/25' },
  'Mestre':       { color: 'text-purple-400',   bg: 'bg-purple-500/10',   border: 'border-purple-500/25' },
};

export default function App() {
  const [currentExerciseId, setCurrentExerciseId] = useState(EXERCISES[0].id);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const [userCodes, setUserCodes] = useState(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_CODE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    const initial = {};
    EXERCISES.forEach(ex => { initial[ex.id] = ex.initialCode; });
    return initial;
  });

  const [completedMap, setCompletedMap] = useState(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_COMPLETED_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return {};
  });

  const [testResult, setTestResult] = useState(null);
  const [liveRoutes, setLiveRoutes] = useState([]);
  const [isDocsOpen, setIsDocsOpen] = useState(false);
  const [isCertificateOpen, setIsCertificateOpen] = useState(false);
  const [rightTab, setRightTab] = useState('tests'); // 'tests' | 'inspector'

  const currentExercise = EXERCISES.find(ex => ex.id === currentExerciseId) || EXERCISES[0];
  const currentCode = userCodes[currentExerciseId] || currentExercise.initialCode;
  const currentIndex = EXERCISES.findIndex(ex => ex.id === currentExerciseId);
  const hasNextExercise = currentIndex < EXERCISES.length - 1;
  const completedCount = Object.keys(completedMap).length;
  const diff = DIFFICULTY_CONFIG[currentExercise.difficulty] || DIFFICULTY_CONFIG['Avançado'];

  // Update live routes on code change
  useEffect(() => {
    const { routes } = parseRailsRoutes(currentCode);
    setLiveRoutes(routes);

    // Auto-evaluate
    const evalRes = evaluateExercise(currentCode, currentExercise.tests);
    setTestResult(evalRes);

    if (evalRes.passed) {
      setCompletedMap(prev => {
        const next = { ...prev, [currentExerciseId]: true };
        localStorage.setItem(LOCAL_STORAGE_COMPLETED_KEY, JSON.stringify(next));
        return next;
      });
    }
  }, [currentCode, currentExerciseId]);

  // Reset results when switching exercises
  useEffect(() => {
    setTestResult(null);
  }, [currentExerciseId]);

  const handleCodeChange = (newCode) => {
    setUserCodes(prev => {
      const next = { ...prev, [currentExerciseId]: newCode };
      localStorage.setItem(LOCAL_STORAGE_CODE_KEY, JSON.stringify(next));
      return next;
    });
  };

  const handleRunTests = () => {
    const evalRes = evaluateExercise(currentCode, currentExercise.tests);
    setTestResult(evalRes);

    if (evalRes.passed) {
      setCompletedMap(prev => {
        const next = { ...prev, [currentExerciseId]: true };
        localStorage.setItem(LOCAL_STORAGE_COMPLETED_KEY, JSON.stringify(next));
        const completedNow = Object.keys(next).length;
        if (completedNow === EXERCISES.length) {
          setTimeout(() => setIsCertificateOpen(true), 600);
        }
        return next;
      });
    }
  };

  const handleResetCurrentCode = () => {
    handleCodeChange(currentExercise.initialCode);
    setTestResult(null);
  };

  const handleResetAllProgress = () => {
    if (window.confirm('Tem certeza de que deseja resetar todo o seu progresso?')) {
      localStorage.removeItem(LOCAL_STORAGE_CODE_KEY);
      localStorage.removeItem(LOCAL_STORAGE_COMPLETED_KEY);
      const initial = {};
      EXERCISES.forEach(ex => { initial[ex.id] = ex.initialCode; });
      setUserCodes(initial);
      setCompletedMap({});
      setTestResult(null);
    }
  };

  const handleNextExercise = () => {
    if (hasNextExercise) {
      setCurrentExerciseId(EXERCISES[currentIndex + 1].id);
      setRightTab('tests');
    }
  };

  return (
    <div className="min-h-screen flex flex-col text-slate-100 bg-[#06090f]">
      
      <Header
        completedCount={completedCount}
        totalCount={EXERCISES.length}
        onOpenDocs={() => setIsDocsOpen(true)}
        onResetProgress={handleResetAllProgress}
        onShowCertificate={() => setIsCertificateOpen(true)}
        isMobileSidebarOpen={isMobileSidebarOpen}
        onToggleMobileSidebar={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
      />

      {/* Main layout */}
      <main className="flex-1 flex flex-col lg:flex-row gap-4 lg:gap-6 p-3 sm:p-6 lg:p-7 mx-auto w-full max-w-[1900px]">
        
        {/* Sidebar */}
        <Sidebar
          exercises={EXERCISES}
          currentExerciseId={currentExerciseId}
          completedMap={completedMap}
          onSelectExercise={(id) => {
            setCurrentExerciseId(id);
            setTestResult(null);
          }}
          isMobileOpen={isMobileSidebarOpen}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
        />

        {/* Center workspace */}
        <section className="flex-1 flex flex-col gap-4 lg:gap-6 min-w-0 min-h-0">
          
          {/* Exercise Card */}
          <div className="glass-panel p-4 sm:p-6 border border-white/10 rounded-2xl">
            {/* Exercise title row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative shrink-0">
                  <div className="h-3 w-3 rounded-full bg-rose-500" />
                  <div className="absolute inset-0 h-3 w-3 rounded-full bg-rose-500 animate-ping opacity-60" />
                </div>
                <h2 className="text-sm sm:text-base font-bold text-white truncate">{currentExercise.title}</h2>
              </div>
              
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <span className={`text-[11px] px-2.5 py-1 rounded-md font-semibold border ${diff.bg} ${diff.color} ${diff.border}`}>
                  {currentExercise.difficulty}
                </span>
                <span className="text-[11px] px-2.5 py-1 rounded-md font-medium bg-slate-800/80 text-slate-400 border border-slate-700/50">
                  {currentExercise.category}
                </span>
                <span className="text-[11px] px-2.5 py-1 rounded-md font-medium bg-slate-800/80 text-slate-400 border border-slate-700/50 font-mono">
                  {currentIndex + 1}/{EXERCISES.length}
                </span>
              </div>
            </div>

            {/* Divider */}
            <div className="divider mb-4" />

            {/* Instructions */}
            <div className="prose prose-invert max-w-none text-xs sm:text-sm text-slate-300 leading-relaxed overflow-x-auto">
              <div dangerouslySetInnerHTML={{ __html: formatMarkdown(currentExercise.instructions) }} />
            </div>
          </div>

          {/* Tab bar */}
          <div className="flex items-center gap-2 pb-3 border-b border-white/10">
            <button
              onClick={() => setRightTab('tests')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                rightTab === 'tests'
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 border border-transparent'
              }`}
            >
              <Code2 className="h-4 w-4" />
              Editor & Testes
            </button>
            
            <button
              onClick={() => setRightTab('inspector')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                rightTab === 'inspector'
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 border border-transparent'
              }`}
            >
              <RouteIcon className="h-4 w-4" />
              bin/rails routes
              {liveRoutes.length > 0 && (
                <span className="ml-1 text-[10px] bg-slate-800 text-slate-300 rounded-full px-2 py-0.5 font-mono border border-slate-700">
                  {liveRoutes.length}
                </span>
              )}
            </button>
          </div>

          {/* Main editing grid */}
          <div className="flex-1 grid grid-cols-1 xl:grid-cols-12 gap-4 lg:gap-6 min-h-[480px]">

            {/* Editor column */}
            <div className={`xl:col-span-7 flex flex-col ${rightTab === 'inspector' ? 'hidden xl:flex' : 'flex'}`}>
              <CodeEditor
                code={currentCode}
                onChange={handleCodeChange}
                onRun={handleRunTests}
                onReset={handleResetCurrentCode}
                hint={currentExercise.hint}
                solutionCode={currentExercise.solutionCode}
              />
            </div>

            {/* Right column */}
            <div className="xl:col-span-5 flex flex-col gap-4 lg:gap-6">
              {rightTab === 'tests' ? (
                <>
                  {/* Test Results takes main space */}
                  <div className="flex-1 min-h-[240px]">
                    <TestResults
                      result={testResult}
                      onNextExercise={handleNextExercise}
                      hasNextExercise={hasNextExercise}
                    />
                  </div>

                  {/* Compact Route Inspector below */}
                  <div className="h-[240px] shrink-0">
                    <RouteInspector routes={liveRoutes} />
                  </div>
                </>
              ) : (
                /* Full-height Inspector */
                <div className="h-full min-h-[350px]">
                  <RouteInspector routes={liveRoutes} />
                </div>
              )}
            </div>
          </div>

        </section>
      </main>

      <ApiDocsModal isOpen={isDocsOpen} onClose={() => setIsDocsOpen(false)} />
      <CertificateModal
        isOpen={isCertificateOpen}
        onClose={() => setIsCertificateOpen(false)}
        onResetProgress={handleResetAllProgress}
      />
    </div>
  );
}

// Markdown formatter for exercise instructions
function formatMarkdown(text) {
  if (!text) return '';
  return text
    .replace(/### (.*?)\n/g, '<h3 style="margin-top:16px; margin-bottom:8px; font-weight:700; color:#fda4af; text-transform:uppercase; letter-spacing:0.05em; font-size:12px; display:flex; align-items:center; gap:6px;">$1</h3>')
    .replace(/\*\*(.*?)\*\*/g, '<strong style="color:#ffffff; font-weight:600;">$1</strong>')
    .replace(/`([^`]+)`/g, '<code style="background:rgba(15,23,42,0.9); border:1px solid rgba(255,255,255,0.1); color:#f43f5e; padding:2px 6px; border-radius:6px; font-family:var(--font-mono); font-size:11px;">$1</code>')
    .replace(/```ruby\n([\s\S]*?)\n```/g, '<pre style="background:#080d18; border:1px solid rgba(255,255,255,0.1); color:#a7f3d0; font-family:var(--font-mono); font-size:12px; padding:14px; margin:12px 0; border-radius:12px; line-height:1.6; overflow-x:auto;">$1</pre>')
    .replace(/- (.*?)(\n|$)/g, '<div style="display:flex; align-items:flex-start; gap:8px; margin:4px 0;"><span style="color:#f43f5e; margin-top:2px; flex-shrink:0;">▸</span><span>$1</span></div>')
    .replace(/\n/g, '<br />');
}
