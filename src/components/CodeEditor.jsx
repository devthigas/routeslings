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
      
      {/* ── Editor Toolbar ── */}
      <div 
        style={{ padding: '14px 20px', borderBottom: '1px solid rgba(255,255,255,0.08)' }} 
        className="flex items-center justify-between bg-slate-900/80"
      >
        <div style={{ gap: '10px' }} className="flex items-center">
          {/* macOS-style dots */}
          <div style={{ gap: '8px', marginRight: '6px' }} className="flex">
            <div className="h-3 w-3 rounded-full bg-rose-500/80" />
            <div className="h-3 w-3 rounded-full bg-amber-500/80" />
            <div className="h-3 w-3 rounded-full bg-emerald-500/80" />
          </div>
          <FileCode className="h-4 w-4 text-rose-400" />
          <span className="font-mono text-xs font-semibold text-slate-300">config/routes.rb</span>
        </div>

        <div style={{ gap: '10px' }} className="flex items-center">
          <button
            onClick={() => { setShowHint(!showHint); setShowSolution(false); }}
            style={{ padding: '6px 12px', fontSize: '12px', gap: '6px', display: 'flex', alignItems: 'center' }}
            className={`btn-secondary ${showHint ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' : ''}`}
            title="Ver Dica"
          >
            <Lightbulb className="h-3.5 w-3.5 text-amber-400" />
            <span>Dica</span>
          </button>

          <button
            onClick={() => { setShowSolution(!showSolution); setShowHint(false); }}
            style={{ padding: '6px 12px', fontSize: '12px', gap: '6px', display: 'flex', alignItems: 'center' }}
            className={`btn-secondary ${showSolution ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' : ''}`}
            title="Ver Solução"
          >
            <Code2 className="h-3.5 w-3.5 text-rose-400" />
            <span>{showSolution ? 'Ocultar' : 'Solução'}</span>
          </button>

          <button 
            onClick={onReset} 
            style={{ padding: '6px 10px' }} 
            className="btn-ghost" 
            title="Reset"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>

          <button 
            onClick={copyCode} 
            style={{ padding: '6px 10px' }} 
            className="btn-ghost" 
            title="Copiar"
          >
            {copied
              ? <Check className="h-3.5 w-3.5 text-emerald-400" />
              : <Copy className="h-3.5 w-3.5" />
            }
          </button>

          <button
            onClick={triggerRun}
            style={{ padding: '7px 16px', fontSize: '12px', gap: '8px', display: 'flex', alignItems: 'center' }}
            className={`btn-ruby ${isRunning ? 'opacity-80' : ''}`}
            title="Executar (Ctrl+Enter)"
          >
            <Play className={`h-3.5 w-3.5 fill-current ${isRunning ? 'animate-pulse' : ''}`} />
            <span>Verificar</span>
            <kbd style={{ padding: '2px 6px', fontSize: '10px' }} className="hidden sm:inline-flex bg-white/10 rounded font-mono">⌃↵</kbd>
          </button>
        </div>
      </div>

      {/* ── Collapsible Hint ── */}
      {showHint && (
        <div style={{ padding: '16px 20px', borderBottom: '1px solid rgba(245,158,11,0.25)' }} className="bg-amber-950/40 animate-slide-up">
          <div style={{ gap: '12px' }} className="flex items-start">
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
        <div style={{ padding: '16px 20px', borderBottom: '1px solid rgba(244,63,94,0.25)' }} className="bg-rose-950/30 animate-slide-up">
          <div style={{ marginBottom: '10px' }} className="flex items-center justify-between">
            <span className="text-xs font-bold text-rose-300">Solução de Referência</span>
            <button
              onClick={() => { onChange(solutionCode); setShowSolution(false); }}
              style={{ padding: '4px 10px', fontSize: '11px', borderRadius: '6px' }}
              className="bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 transition-colors"
            >
              ↳ Aplicar no Editor
            </button>
          </div>
          <pre style={{ padding: '16px', borderRadius: '12px', fontSize: '12px' }} className="font-mono text-emerald-200 bg-slate-950/80 border border-white/10 overflow-x-auto leading-relaxed">
            {solutionCode}
          </pre>
        </div>
      )}

      {/* ── Code Area ── */}
      <div className="relative flex-1 flex bg-[#080d18] overflow-hidden">
        {/* Line Numbers */}
        <div
          ref={lineNumbersRef}
          style={{ padding: '20px 0', width: '48px', lineHeight: '1.7rem' }}
          className="select-none text-right bg-transparent border-r border-white/10 text-slate-600 text-xs font-mono shrink-0 overflow-hidden"
        >
          {lines.map((_, idx) => (
            <div key={idx} style={{ height: '1.7rem', paddingRight: '12px' }}>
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
          style={{ padding: '20px', lineHeight: '1.7rem', fontSize: '13.5px' }}
          className="editor-textarea flex-1 w-full h-full bg-transparent text-rose-100 placeholder-slate-700 border-none outline-none resize-none font-mono focus:ring-0"
          placeholder="# Escreva suas rotas Rails aqui..."
        />
      </div>

      {/* ── Editor Footer ── */}
      <div style={{ padding: '10px 20px', borderTop: '1px solid rgba(255,255,255,0.08)' }} className="bg-slate-900/60 flex items-center justify-between text-xs text-slate-500">
        <div style={{ gap: '8px' }} className="flex items-center">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Ruby · Rails DSL</span>
        </div>
        <span className="font-mono">{lines.length} {lines.length === 1 ? 'linha' : 'linhas'}</span>
      </div>

    </div>
  );
}
