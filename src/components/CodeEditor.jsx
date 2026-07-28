import React, { useState, useRef, useEffect } from 'react';
import { Play, RotateCcw, Lightbulb, Check, FileCode, Copy, Code2 } from 'lucide-react';

export function CodeEditor({ 
  code, 
  onChange, 
  onRun, 
  onReset, 
  hint, 
  solutionCode 
}) {
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isRunning, setIsRunning] = useState(false);

  const textareaRef = useRef(null);
  const lineNumbersRef = useRef(null);

  const lines = code.split('\n');

  // Sync textarea and line numbers scroll
  const handleScroll = (e) => {
    if (lineNumbersRef.current) {
      lineNumbersRef.current.scrollTop = e.target.scrollTop;
    }
  };

  // Handle Tab key and keyboard shortcuts
  const handleKeyDown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = e.target.selectionStart;
      const end = e.target.selectionEnd;
      const newCode = code.substring(0, start) + '  ' + code.substring(end);
      onChange(newCode);
      setTimeout(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = textareaRef.current.selectionEnd = start + 2;
        }
      }, 0);
    } else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      triggerRun();
    }
  };

  const triggerRun = () => {
    setIsRunning(true);
    onRun();
    setTimeout(() => setIsRunning(false), 600);
  };

  const copyCode = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // When exercise changes, collapse hint/solution
  useEffect(() => {
    setShowHint(false);
    setShowSolution(false);
  }, [solutionCode]);

  return (
    <div className="glass-panel flex flex-col h-full overflow-hidden" style={{ borderRadius: '16px', border: '1px solid rgba(255,255,255,0.09)' }}>
      
      {/* ── Editor Toolbar (Responsive Wrap & Scroll) ── */}
      <div className="px-3 py-2.5 sm:px-5 sm:py-3 bg-slate-900/90 border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {/* macOS-style dots */}
          <div className="hidden sm:flex gap-1.5 mr-1">
            <div className="h-3 w-3 rounded-full bg-rose-500/80" />
            <div className="h-3 w-3 rounded-full bg-amber-500/80" />
            <div className="h-3 w-3 rounded-full bg-emerald-500/80" />
          </div>
          <FileCode className="h-4 w-4 text-rose-400 shrink-0" />
          <span className="font-mono text-xs font-semibold text-slate-300">config/routes.rb</span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar">
          <button
            onClick={() => { setShowHint(!showHint); setShowSolution(false); }}
            className={`btn-secondary py-1 px-2.5 sm:py-1.5 sm:px-3 text-xs gap-1.5 ${showHint ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' : ''}`}
            title="Ver Dica"
          >
            <Lightbulb className="h-3.5 w-3.5 text-amber-400 shrink-0" />
            <span>Dica</span>
          </button>

          <button
            onClick={() => { setShowSolution(!showSolution); setShowHint(false); }}
            className={`btn-secondary py-1 px-2.5 sm:py-1.5 sm:px-3 text-xs gap-1.5 ${showSolution ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' : ''}`}
            title="Ver Solução"
          >
            <Code2 className="h-3.5 w-3.5 text-rose-400 shrink-0" />
            <span>{showSolution ? 'Ocultar' : 'Solução'}</span>
          </button>

          <button 
            onClick={onReset} 
            className="btn-ghost py-1 px-2 sm:py-1.5 sm:px-2.5 text-xs" 
            title="Reset"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>

          <button 
            onClick={copyCode} 
            className="btn-ghost py-1 px-2 sm:py-1.5 sm:px-2.5 text-xs" 
            title="Copiar"
          >
            {copied
              ? <Check className="h-3.5 w-3.5 text-emerald-400" />
              : <Copy className="h-3.5 w-3.5" />
            }
          </button>

          <button
            onClick={triggerRun}
            className={`btn-ruby py-1 px-3 sm:py-1.5 sm:px-4 text-xs gap-1.5 ${isRunning ? 'opacity-80' : ''}`}
            title="Executar (Ctrl+Enter)"
          >
            <Play className={`h-3.5 w-3.5 fill-current ${isRunning ? 'animate-pulse' : ''}`} />
            <span>Verificar</span>
            <kbd className="hidden md:inline-flex text-[9px] bg-white/10 rounded px-1 py-0.5 font-mono">⌃↵</kbd>
          </button>
        </div>
      </div>

      {/* ── Collapsible Hint ── */}
      {showHint && (
        <div className="p-4 bg-amber-950/40 border-b border-amber-500/30 animate-slide-up">
          <div className="flex items-start gap-3">
            <Lightbulb className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
            <div className="text-xs text-amber-200 leading-relaxed">
              <span className="text-amber-300 font-bold">Dica: </span>
              {hint}
            </div>
          </div>
        </div>
      )}

      {/* ── Collapsible Solution ── */}
      {showSolution && (
        <div className="p-4 bg-rose-950/30 border-b border-rose-500/30 animate-slide-up">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-rose-300">Solução de Referência</span>
            <button
              onClick={() => { onChange(solutionCode); setShowSolution(false); }}
              className="text-[11px] bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 px-2.5 py-1 rounded-md transition-colors"
            >
              ↳ Aplicar no Editor
            </button>
          </div>
          <pre className="font-mono text-xs text-emerald-200 bg-slate-950/80 border border-white/10 p-3.5 rounded-xl overflow-x-auto leading-relaxed">
            {solutionCode}
          </pre>
        </div>
      )}

      {/* ── Code Area ── */}
      <div className="relative flex-1 flex bg-[#080d18] overflow-hidden min-h-[300px]">
        {/* Line Numbers */}
        <div
          ref={lineNumbersRef}
          style={{ lineHeight: '1.7rem' }}
          className="select-none py-4 text-right bg-transparent border-r border-white/10 text-slate-600 text-xs font-mono w-9 sm:w-12 shrink-0 overflow-hidden"
        >
          {lines.map((_, idx) => (
            <div key={idx} className="pr-2 sm:pr-3" style={{ height: '1.7rem' }}>
              {idx + 1}
            </div>
          ))}
        </div>

        {/* Textarea */}
        <textarea
          ref={textareaRef}
          value={code}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          onScroll={handleScroll}
          spellCheck={false}
          style={{ lineHeight: '1.7rem' }}
          className="editor-textarea flex-1 w-full h-full p-4 bg-transparent text-[13px] sm:text-[14px] text-rose-100 placeholder-slate-700 border-none outline-none resize-none font-mono focus:ring-0"
          placeholder="# Escreva suas rotas Rails aqui..."
        />
      </div>

      {/* ── Editor Footer ── */}
      <div className="px-4 py-2 bg-slate-900/70 border-t border-white/10 flex items-center justify-between text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Ruby · Rails DSL</span>
        </div>
        <span className="font-mono">{lines.length} {lines.length === 1 ? 'linha' : 'linhas'}</span>
      </div>

    </div>
  );
}
