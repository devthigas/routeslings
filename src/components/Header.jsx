import React from 'react';
import { Terminal, BookOpen, RotateCcw, Trophy, Award, Sparkles, Flame, ChevronRight } from 'lucide-react';

export function Header({ 
  completedCount, 
  totalCount, 
  onOpenDocs, 
  onResetProgress, 
  onShowCertificate 
}) {
  const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  const isMaster = completedCount === totalCount && totalCount > 0;

  return (
    <header 
      className="glass-panel sticky top-0 z-40"
      style={{ 
        borderRadius: '0 0 16px 16px', 
        padding: '16px 28px',
        marginBottom: '0',
        borderTop: 'none',
        borderBottom: '1px solid rgba(225, 29, 72, 0.15)'
      }}
    >
      <div style={{ maxWidth: '1800px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '24px' }}>
        
        {/* Brand */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexShrink: 0 }}>
          <div className="relative flex items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 via-rose-600 to-rose-900 shadow-lg shadow-rose-950/60"
            style={{ height: '40px', width: '40px' }}
          >
            <Flame className="h-5 w-5 text-white" />
            {isMaster && (
              <span className="absolute flex items-center justify-center rounded-full bg-amber-400 font-bold text-black shadow-md"
                style={{ bottom: '-4px', right: '-4px', height: '18px', width: '18px', fontSize: '9px' }}
              >
                ★
              </span>
            )}
          </div>
          <div>
            <h1 style={{ fontSize: '17px', fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1, color: 'white' }}>
              Rails <span className="text-gradient-ruby">Routeslings</span>
            </h1>
            <p style={{ fontSize: '11px', color: '#64748b', marginTop: '4px' }}>
              Interactive Rails Routing Exercises
            </p>
          </div>
          <span className="hidden sm:inline-flex rounded-full bg-rose-500/10 border border-rose-500/20"
            style={{ padding: '3px 10px', fontSize: '10px', fontWeight: 600, color: '#fb7185' }}
          >
            Rails 7.1
          </span>
        </div>

        {/* Progress Bar */}
        <div className="hidden md:flex flex-1 items-center" style={{ maxWidth: '280px', gap: '14px' }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '11px', fontWeight: 500, marginBottom: '8px' }}>
              <span style={{ color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Trophy style={{ height: '13px', width: '13px', color: '#fbbf24' }} />
                {completedCount} / {totalCount}
              </span>
              <span className="font-mono" style={{ color: '#fb7185', fontWeight: 700 }}>{percentage}%</span>
            </div>
            <div style={{ height: '7px', width: '100%', overflow: 'hidden', borderRadius: '10px', background: 'rgba(15,23,42,0.8)', position: 'relative' }}>
              <div
                style={{
                  height: '100%',
                  borderRadius: '10px',
                  transition: 'all 0.7s ease-out',
                  position: 'relative',
                  overflow: 'hidden',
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
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {isMaster && (
            <button
              onClick={onShowCertificate}
              className="btn-ruby"
              style={{ padding: '8px 14px', fontSize: '12px', gap: '8px' }}
              title="Ver Certificado"
            >
              <Award style={{ height: '15px', width: '15px' }} />
              <span className="hidden sm:inline">Certificado</span>
            </button>
          )}

          <button
            onClick={onOpenDocs}
            className="btn-secondary"
            style={{ padding: '8px 14px', fontSize: '12px' }}
            title="Guia da API Rails Routing"
          >
            <BookOpen style={{ height: '15px', width: '15px', color: '#fb7185' }} />
            <span className="hidden sm:inline">Guia API</span>
          </button>

          <button
            onClick={onResetProgress}
            className="btn-ghost"
            style={{ padding: '8px 12px', fontSize: '12px' }}
            title="Resetar progresso"
          >
            <RotateCcw style={{ height: '15px', width: '15px' }} />
          </button>
        </div>

      </div>
    </header>
  );
}
