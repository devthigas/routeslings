import React from 'react';
import { Terminal, CheckCircle, XCircle, ArrowRight, AlertTriangle, Sparkles, Circle } from 'lucide-react';

export function TestResults({ 
  result, 
  onNextExercise, 
  hasNextExercise 
}) {
  if (!result) {
    return (
      <div 
        className="glass-panel flex flex-col items-center justify-center text-center text-slate-500 h-full border-dashed"
        style={{ borderRadius: '16px', border: '2px dashed rgba(255,255,255,0.1)', padding: '40px 24px' }}
      >
        <div style={{ padding: '16px', borderRadius: '14px', marginBottom: '16px' }} className="bg-slate-900/80">
          <Terminal className="h-8 w-8 text-slate-500" />
        </div>
        <p style={{ maxWidth: '220px', lineHeight: '1.6' }} className="text-xs text-slate-400">
          Pressione <span className="text-rose-400 font-mono font-bold">Verificar</span> ou <span className="text-rose-400 font-mono font-bold">Ctrl+Enter</span> para testar suas rotas.
        </p>
      </div>
    );
  }

  const { passed, notStarted, message, testResults = [] } = result;
  const passedCount = testResults.filter(t => t.passed).length;

  return (
    <div 
      className={`glass-panel flex flex-col h-full overflow-hidden transition-all ${
        passed 
          ? 'border-emerald-500/40' 
          : notStarted 
          ? 'border-slate-700/60'
          : 'border-rose-500/30'
      }`}
      style={{ borderRadius: '16px' }}
    >
      
      {/* ── Header ── */}
      <div style={{ padding: '14px 20px', borderBottom: '1px solid rgba(255,255,255,0.08)' }} className="flex items-center justify-between bg-slate-900/80">
        <div style={{ gap: '10px' }} className="flex items-center">
          <Terminal className="h-4 w-4 text-slate-400" />
          <span className="font-mono text-xs font-bold text-slate-300">
            Console de Testes
          </span>
        </div>
        <div 
          style={{ gap: '8px', padding: '6px 12px', fontSize: '11px' }} 
          className={`flex items-center font-bold font-mono rounded-full border ${
            passed 
              ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
              : notStarted
              ? 'bg-slate-800 text-slate-400 border-slate-700'
              : 'bg-rose-500/15 text-rose-400 border-rose-500/30'
          }`}
        >
          {passed ? (
            <><CheckCircle className="h-3.5 w-3.5" /> PASSED</>
          ) : notStarted ? (
            <><Circle className="h-3.5 w-3.5" /> WAITING</>
          ) : (
            <><XCircle className="h-3.5 w-3.5" /> {passedCount}/{testResults.length} FAILED</>
          )}
        </div>
      </div>

      {/* ── Content ── */}
      <div style={{ padding: '20px', gap: '16px', display: 'flex', flexDirection: 'column' }} className="flex-1 overflow-y-auto bg-slate-950/60">
        
        {/* Status Banner */}
        <div 
          style={{ padding: '16px 20px', borderRadius: '14px', gap: '12px' }} 
          className={`border flex items-start animate-slide-up ${
            passed 
              ? 'bg-emerald-950/40 border-emerald-500/30' 
              : notStarted
              ? 'bg-slate-900/60 border-slate-700/60'
              : 'bg-rose-950/30 border-rose-500/30'
          }`}
        >
          {passed ? (
            <CheckCircle className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
          ) : notStarted ? (
            <Circle className="h-5 w-5 text-slate-500 shrink-0 mt-0.5" />
          ) : (
            <XCircle className="h-5 w-5 text-rose-400 shrink-0 mt-0.5" />
          )}
          <div style={{ gap: '6px', display: 'flex', flexDirection: 'column' }}>
            <p className={`text-xs font-bold ${
              passed ? 'text-emerald-300' : notStarted ? 'text-slate-400' : 'text-rose-300'
            }`}>
              {message}
            </p>
            {passed && (
              <p className="text-xs text-emerald-400/80">
                config/routes.rb respondeu corretamente a todas as requisições HTTP!
              </p>
            )}
          </div>
        </div>

        {/* Test Cases */}
        {testResults.length > 0 && (
          <div style={{ gap: '12px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ paddingLeft: '4px' }} className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
              Especificações ({passedCount}/{testResults.length})
            </div>

            {testResults.map((test, idx) => (
              <div
                key={idx}
                style={{ borderRadius: '12px' }}
                className={`border transition-all ${
                  test.passed
                    ? 'bg-slate-900/50 border-slate-800'
                    : 'bg-rose-950/20 border-rose-900/50'
                }`}
              >
                <div style={{ padding: '12px 16px', gap: '10px' }} className="flex items-start">
                  <span className={`text-xs font-bold shrink-0 ${
                    test.passed ? 'text-emerald-400' : 'text-rose-400'
                  }`}>
                    {test.passed ? '✓' : '✗'}
                  </span>
                  <span className={`text-xs font-mono leading-relaxed ${
                    test.passed ? 'text-slate-200' : 'text-rose-200'
                  }`}>
                    {test.description}
                  </span>
                </div>

                {!test.passed && test.hint && (
                  <div style={{ margin: '0 16px 14px', padding: '12px 14px', borderRadius: '10px', gap: '10px' }} className="bg-amber-950/30 border border-amber-500/30 flex items-start">
                    <AlertTriangle className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                    <span className="text-xs text-amber-200/90 leading-relaxed">{test.hint}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ── Next Exercise CTA ── */}
      {passed && hasNextExercise && (
        <div style={{ padding: '16px 20px', borderTop: '1px solid rgba(16,185,129,0.3)' }} className="bg-gradient-to-r from-emerald-950/50 to-slate-900/80 flex items-center justify-between animate-slide-up">
          <span style={{ gap: '8px' }} className="text-xs text-emerald-400 font-bold flex items-center">
            <Sparkles className="h-4 w-4" />
            Concluído!
          </span>
          <button
            onClick={onNextExercise}
            style={{ padding: '8px 16px', fontSize: '12px', gap: '8px' }}
            className="btn-ruby"
          >
            Próximo
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}

      {passed && !hasNextExercise && (
        <div style={{ padding: '16px 20px', borderTop: '1px solid rgba(245,158,11,0.3)', gap: '10px' }} className="bg-gradient-to-r from-amber-950/50 to-slate-900/80 flex items-center animate-slide-up">
          <Sparkles className="h-5 w-5 text-amber-400" />
          <span className="text-xs text-amber-300 font-bold">
            🏆 Todos os exercícios concluídos!
          </span>
        </div>
      )}

    </div>
  );
}
