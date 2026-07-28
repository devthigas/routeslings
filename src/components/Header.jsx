import React from 'react';
import { BookOpen, RotateCcw, Trophy, Award, Flame, Menu, X } from 'lucide-react';

export function Header({ 
  completedCount, 
  totalCount, 
  onOpenDocs, 
  onResetProgress, 
  onShowCertificate,
  isMobileSidebarOpen,
  onToggleMobileSidebar
}) {
  const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  const isMaster = completedCount === totalCount && totalCount > 0;

  return (
    <header 
      className="glass-panel sticky top-0 z-40 px-4 py-3 sm:px-7 sm:py-4"
      style={{ 
        borderRadius: '0 0 16px 16px', 
        marginBottom: '0',
        borderTop: 'none',
        borderBottom: '1px solid rgba(225, 29, 72, 0.15)'
      }}
    >
      <div style={{ maxWidth: '1800px', margin: '0 auto' }} className="flex items-center justify-between gap-3 sm:gap-6">
        
        {/* Left: Mobile Menu Toggle + Brand */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onToggleMobileSidebar}
            className="lg:hidden flex items-center justify-center h-9 w-9 rounded-xl bg-slate-800/90 border border-slate-700/80 text-rose-400 hover:text-white transition-colors"
            title="Abrir Lista de Exercícios"
          >
            {isMobileSidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 via-rose-600 to-rose-900 shadow-lg shadow-rose-950/60 h-9 w-9 sm:h-10 sm:w-10">
              <Flame className="h-5 w-5 text-white" />
              {isMaster && (
                <span className="absolute flex items-center justify-center rounded-full bg-amber-400 font-bold text-black shadow-md -bottom-1 -right-1 h-4 w-4 text-[9px]">
                  ★
                </span>
              )}
            </div>
            <div>
              <h1 className="text-sm sm:text-base font-bold tracking-tight text-white leading-none">
                Rails <span className="text-gradient-ruby">Routeslings</span>
              </h1>
              <p className="text-[10px] sm:text-[11px] text-slate-400 mt-0.5">
                Interactive Rails Routing Exercises
              </p>
            </div>
            <span className="hidden md:inline-flex rounded-full bg-rose-500/10 border border-rose-500/20 px-2.5 py-0.5 text-[10px] font-semibold text-rose-400">
              Rails 7.1
            </span>
          </div>
        </div>

        {/* Progress Bar (Desktop & Tablet) */}
        <div className="hidden md:flex flex-1 items-center max-w-[260px] lg:max-w-[280px] gap-3">
          <div className="flex-1">
            <div className="flex items-center justify-between text-xs font-medium mb-1.5">
              <span className="text-slate-400 flex items-center gap-1.5">
                <Trophy className="h-3.5 w-3.5 text-amber-400" />
                {completedCount} / {totalCount}
              </span>
              <span className="text-rose-400 font-mono font-bold">{percentage}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-900 relative">
              <div
                className="h-full rounded-full transition-all duration-700 ease-out relative overflow-hidden"
                style={{
                  width: `${percentage}%`,
                  background: 'linear-gradient(90deg, #e11d48, #f43f5e, #fbbf24)',
                }}
              >
                {percentage > 0 && (
                  <div className="absolute inset-0 shimmer-bar opacity-40" />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Mobile progress counter pill */}
          <div className="flex md:hidden items-center gap-1 bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 text-[11px] font-mono">
            <span className="text-amber-400 font-bold">{completedCount}</span>
            <span className="text-slate-600">/</span>
            <span className="text-slate-400">{totalCount}</span>
          </div>

          {isMaster && (
            <button
              onClick={onShowCertificate}
              className="btn-ruby py-1.5 px-3 text-xs gap-1.5"
              title="Ver Certificado"
            >
              <Award className="h-4 w-4" />
              <span className="hidden sm:inline">Certificado</span>
            </button>
          )}

          <button
            onClick={onOpenDocs}
            className="btn-secondary py-1.5 px-3 text-xs gap-1.5"
            title="Guia da API Rails Routing"
          >
            <BookOpen className="h-4 w-4 text-rose-400" />
            <span className="hidden sm:inline">Guia API</span>
          </button>

          <button
            onClick={onResetProgress}
            className="btn-ghost py-1.5 px-2.5 text-xs"
            title="Resetar progresso"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>

      </div>
    </header>
  );
}
