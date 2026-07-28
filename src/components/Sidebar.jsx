import React, { useState } from 'react';
import { CheckCircle2, Zap, Search, ChevronRight } from 'lucide-react';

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
  onSelectExercise 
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

  return (
    <aside 
      className="glass-panel flex flex-col shrink-0 overflow-hidden w-full lg:w-[310px] xl:w-[330px]"
      style={{ height: 'calc(100vh - 120px)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.09)' }}
    >
      
      {/* Sidebar Header */}
      <div style={{ padding: '20px 20px 16px', borderBottom: '1px solid rgba(255,255,255,0.08)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h2 style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', display: 'flex', alignItems: 'center', gap: '8px' }} className="uppercase text-slate-400">
            <Zap className="h-4 w-4 text-rose-500" />
            Exercícios
          </h2>
          <div style={{ padding: '4px 10px', display: 'flex', alignItems: 'center', gap: '6px' }} className="bg-slate-800/80 rounded-full border border-slate-700/60">
            <span className="text-emerald-400 text-xs font-bold">{completedCount}</span>
            <span className="text-slate-500 text-xs">/</span>
            <span className="text-slate-300 text-xs font-semibold">{exercises.length}</span>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
          <input
            type="text"
            placeholder="Buscar exercício..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ padding: '10px 12px 10px 36px', fontSize: '12px', borderRadius: '10px' }}
            className="w-full bg-slate-950/80 border border-slate-800 text-slate-200 placeholder-slate-600 focus:border-rose-500/50 focus:outline-none focus:ring-1 focus:ring-rose-500/30 transition-colors"
          />
        </div>

        {/* Category Pills */}
        <div style={{ gap: '6px', paddingBottom: '4px' }} className="flex items-center overflow-x-auto no-scrollbar">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              style={{ padding: '6px 12px', borderRadius: '8px', fontSize: '10px', fontWeight: 600 }}
              className={`whitespace-nowrap transition-all ${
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
      <div style={{ padding: '16px', gap: '12px', display: 'flex', flexDirection: 'column' }} className="flex-1 overflow-y-auto">
        {filteredExercises.length === 0 ? (
          <div style={{ padding: '32px 16px' }} className="text-center text-slate-500 text-xs">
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
                onClick={() => onSelectExercise(ex.id)}
                style={{ padding: '16px 16px 16px 20px', borderRadius: '14px' }}
                className={`w-full text-left transition-all border flex items-start gap-3 group relative overflow-hidden ${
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
                <div style={{ marginTop: '2px' }} className="shrink-0">
                  {isCompleted ? (
                    <div className="h-5 w-5 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    </div>
                  ) : isSelected ? (
                    <div className="h-5 w-5 rounded-full bg-rose-500/20 border border-rose-500/50 flex items-center justify-center">
                      <Zap className="h-3 w-3 text-rose-400" />
                    </div>
                  ) : (
                    <div className="h-5 w-5 rounded-full border border-slate-700/80 flex items-center justify-center">
                      <div className="h-2 w-2 rounded-full bg-slate-600" />
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div style={{ marginBottom: '6px' }} className="flex items-start justify-between gap-2">
                    <span className={`text-xs font-bold leading-snug ${
                      isSelected ? 'text-white' : isCompleted ? 'text-emerald-300' : 'text-slate-200'
                    }`}>
                      {ex.title}
                    </span>
                  </div>
                  <div style={{ gap: '8px' }} className="flex items-center">
                    <span className={`text-[10px] px-2 py-0.5 rounded-md font-semibold border ${diff.bg} ${diff.color} ${diff.border}`}>
                      {ex.difficulty}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">
                      {ex.category}
                    </span>
                  </div>
                </div>

                {/* Arrow on hover */}
                <ChevronRight className={`h-4 w-4 shrink-0 transition-all ${
                  isSelected ? 'text-rose-400 opacity-100' : 'text-slate-600 opacity-0 group-hover:opacity-100 group-hover:text-slate-300'
                }`} />
              </button>
            );
          })
        )}
      </div>

      {/* Footer */}
      <div style={{ padding: '14px 20px', borderTop: '1px solid rgba(255,255,255,0.08)' }} className="flex items-center justify-between">
        <span className="text-xs text-slate-500 font-mono">rustlings-style</span>
        <div style={{ gap: '4px' }} className="flex">
          {[...Array(Math.min(exercises.length, 13))].map((_, i) => (
            <div
              key={i}
              className={`h-2 w-2 rounded-full transition-all ${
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
}
