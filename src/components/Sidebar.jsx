import React, { useState } from 'react';
import { CheckCircle2, Zap, Search, ChevronRight, X } from 'lucide-react';

const DIFFICULTY_CONFIG = {
  'Iniciante':    { color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' },
  'Intermediário':{ color: 'text-amber-400',   bg: 'bg-amber-500/10',   border: 'border-amber-500/20' },
  'Avançado':     { color: 'text-rose-400',     bg: 'bg-rose-500/10',     border: 'border-rose-500/20' },
  'Mestre':       { color: 'text-purple-400',   bg: 'bg-purple-500/10',   border: 'border-purple-500/20' },
};

export function Sidebar({ 
  exercises, 
  currentExerciseId, 
  completedMap, 
  onSelectExercise,
  isMobileOpen,
  onCloseMobile
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('Todos');

  const categories = ['Todos', 'Básico', 'Resourceful', 'Avançado', 'Organização', 'Arquitetura', 'Desafio Final'];

  const filteredExercises = exercises.filter(ex => {
    const matchesSearch = ex.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          ex.summary.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'Todos' || ex.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const completedCount = Object.keys(completedMap).length;

  const handleSelect = (id) => {
    onSelectExercise(id);
    if (onCloseMobile) onCloseMobile();
  };

  const sidebarContent = (
    <aside 
      className="glass-panel flex flex-col shrink-0 overflow-hidden w-full lg:w-[310px] xl:w-[330px] h-full lg:h-[calc(100vh-120px)]"
      style={{ borderRadius: '16px', border: '1px solid rgba(255,255,255,0.09)' }}
    >
      {/* Sidebar Header */}
      <div style={{ padding: '16px', borderBottom: '1px solid rgba(255,255,255,0.08)' }} className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
            <Zap className="h-4 w-4 text-rose-500" />
            Exercícios
          </h2>
          
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 bg-slate-800/80 rounded-full px-2.5 py-0.5 border border-slate-700/60">
              <span className="text-emerald-400 text-xs font-bold">{completedCount}</span>
              <span className="text-slate-500 text-xs">/</span>
              <span className="text-slate-300 text-xs font-semibold">{exercises.length}</span>
            </div>

            {/* Mobile close button inside header */}
            {onCloseMobile && (
              <button
                onClick={onCloseMobile}
                className="lg:hidden p-1 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
                title="Fechar"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-500" />
          <input
            type="text"
            placeholder="Buscar exercício..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-lg bg-slate-950/80 border border-slate-800 py-2 pl-9 pr-3 text-xs text-slate-200 placeholder-slate-600 focus:border-rose-500/50 focus:outline-none focus:ring-1 focus:ring-rose-500/30 transition-colors"
          />
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-2.5 py-1 rounded-md whitespace-nowrap text-[10px] font-semibold transition-all ${
                categoryFilter === cat
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 border border-transparent'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Exercise List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {filteredExercises.length === 0 ? (
          <div className="p-6 text-center text-slate-500 text-xs">
            Nenhum exercício encontrado.
          </div>
        ) : (
          filteredExercises.map((ex) => {
            const isSelected = ex.id === currentExerciseId;
            const isCompleted = !!completedMap[ex.id];
            const diff = DIFFICULTY_CONFIG[ex.difficulty] || DIFFICULTY_CONFIG['Avançado'];

            return (
              <button
                key={ex.id}
                onClick={() => handleSelect(ex.id)}
                className={`w-full text-left p-3.5 rounded-xl transition-all border flex items-start gap-3 group relative overflow-hidden ${
                  isSelected
                    ? 'bg-gradient-to-r from-rose-950/60 to-slate-900/90 border-rose-500/50 shadow-lg shadow-rose-950/30'
                    : 'bg-slate-900/30 border-slate-800/60 hover:bg-slate-800/50 hover:border-slate-700/80'
                }`}
              >
                {/* Active indicator line */}
                {isSelected && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-rose-400 to-rose-700 rounded-r" />
                )}

                {/* Status Icon */}
                <div className="mt-0.5 shrink-0">
                  {isCompleted ? (
                    <div className="h-4 w-4 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                    </div>
                  ) : isSelected ? (
                    <div className="h-4 w-4 rounded-full bg-rose-500/20 border border-rose-500/50 flex items-center justify-center">
                      <Zap className="h-3 w-3 text-rose-400" />
                    </div>
                  ) : (
                    <div className="h-4 w-4 rounded-full border border-slate-700/80 flex items-center justify-center">
                      <div className="h-1.5 w-1.5 rounded-full bg-slate-600" />
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <span className={`text-xs font-bold leading-snug ${
                      isSelected ? 'text-white' : isCompleted ? 'text-emerald-300' : 'text-slate-200'
                    }`}>
                      {ex.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className={`text-[9px] px-1.5 py-0.5 rounded-md font-semibold border ${diff.bg} ${diff.color} ${diff.border}`}>
                      {ex.difficulty}
                    </span>
                    <span className="text-[9px] text-slate-400 font-medium">
                      {ex.category}
                    </span>
                  </div>
                </div>

                {/* Arrow */}
                <ChevronRight className={`h-4 w-4 shrink-0 transition-all ${
                  isSelected ? 'text-rose-400 opacity-100' : 'text-slate-600 opacity-0 group-hover:opacity-100 group-hover:text-slate-300'
                }`} />
              </button>
            );
          })
        )}
      </div>

      {/* Footer */}
      <div className="p-3 border-t border-white/10 flex items-center justify-between">
        <span className="text-[10px] text-slate-500 font-mono">rustlings-style</span>
        <div className="flex gap-1">
          {[...Array(Math.min(exercises.length, 13))].map((_, i) => (
            <div
              key={i}
              className={`h-1.5 w-1.5 rounded-full transition-all ${
                completedMap[exercises[i]?.id]
                  ? 'bg-emerald-500 shadow-sm shadow-emerald-500/50'
                  : exercises[i]?.id === currentExerciseId
                  ? 'bg-rose-500 shadow-sm shadow-rose-500/50'
                  : 'bg-slate-800'
              }`}
            />
          ))}
        </div>
      </div>

    </aside>
  );

  return (
    <>
      {/* Desktop Sidebar (visible on lg+) */}
      <div className="hidden lg:block shrink-0">
        {sidebarContent}
      </div>

      {/* Mobile Drawer (visible on mobile when open) */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          {/* Backdrop */}
          <div 
            onClick={onCloseMobile} 
            className="fixed inset-0 bg-black/70 backdrop-blur-sm animate-fade-in"
          />
          {/* Drawer container */}
          <div className="relative z-10 w-[85%] max-w-[340px] h-full p-3 animate-slide-up">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
