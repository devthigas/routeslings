import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Award, Trophy, CheckCircle2, RotateCcw, X, Sparkles, Terminal } from 'lucide-react';

export function CertificateModal({ isOpen, onClose, onResetProgress }) {
  useEffect(() => {
    if (isOpen) {
      // Trigger festive confetti explosion
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-slide-up">
      <div className="glass-panel w-full max-w-lg p-8 relative border-2 border-amber-500/40 shadow-2xl text-center space-y-6">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Certificate Badge */}
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-rose-700 shadow-xl shadow-amber-500/20 ring-4 ring-amber-400/20">
          <Trophy className="h-10 w-10 text-white" />
        </div>

        <div className="space-y-2">
          <span className="px-3 py-1 rounded-full text-xs font-bold font-mono bg-amber-500/20 text-amber-300 border border-amber-500/30 uppercase tracking-widest">
            Certificado de Maestria
          </span>
          <h2 className="text-2xl font-extrabold text-white">
            Ruby on Rails <span className="text-gradient-ruby">Route Master</span>
          </h2>
          <p className="text-xs text-slate-300 max-w-sm mx-auto">
            Parabéns! Você concluiu com sucesso todos os 13 exercícios práticos do <strong className="text-rose-400">Rails Routeslings</strong>.
          </p>
        </div>

        {/* Certificate Card Details */}
        <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 text-left font-mono text-xs space-y-2 text-slate-300">
          <div className="flex justify-between border-b border-slate-800 pb-2">
            <span className="text-slate-500">Módulo Concluído:</span>
            <span className="text-rose-300 font-bold">ActionDispatch::Routing::Mapper DSL</span>
          </div>
          <div className="flex justify-between border-b border-slate-800 pb-2">
            <span className="text-slate-500">Exercícios Resolvidos:</span>
            <span className="text-emerald-400 font-bold">13 / 13 (100%)</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Nível Obtido:</span>
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <Sparkles className="h-3.5 w-3.5" /> Architect Router Master
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            onClick={onClose}
            className="btn-ruby py-2 px-5 text-xs font-bold"
          >
            <span>Continuar Explorando</span>
          </button>

          <button
            onClick={onResetProgress}
            className="btn-secondary py-2 px-4 text-xs"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Refazer Exercícios</span>
          </button>
        </div>

      </div>
    </div>
  );
}
