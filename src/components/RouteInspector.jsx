import React, { useState } from 'react';
import { Route, Search, Database } from 'lucide-react';

const VERB_STYLES = {
  GET:    'verb-get',
  POST:   'verb-post',
  PATCH:  'verb-patch',
  PUT:    'verb-put',
  DELETE: 'verb-delete',
};

export function RouteInspector({ routes = [] }) {
  const [filterText, setFilterText] = useState('');
  const [verbFilter, setVerbFilter] = useState('ALL');

  const verbs = ['ALL', 'GET', 'POST', 'PATCH', 'PUT', 'DELETE'];

  const filteredRoutes = routes.filter(r => {
    const matchesText =
      (r.path && r.path.toLowerCase().includes(filterText.toLowerCase())) ||
      (r.controllerAction && r.controllerAction.toLowerCase().includes(filterText.toLowerCase())) ||
      (r.helperName && r.helperName.toLowerCase().includes(filterText.toLowerCase()));
    const matchesVerb = verbFilter === 'ALL' || r.verb === verbFilter;
    return matchesText && matchesVerb;
  });

  return (
    <div className="glass-panel flex flex-col h-full overflow-hidden" style={{ borderRadius: '16px', border: '1px solid rgba(255,255,255,0.09)' }}>
      
      {/* ── Header ── */}
      <div 
        style={{ padding: '14px 20px', borderBottom: '1px solid rgba(255,255,255,0.08)', gap: '16px' }} 
        className="bg-slate-900/80 flex items-center justify-between"
      >
        <div style={{ gap: '10px' }} className="flex items-center">
          <div style={{ padding: '6px', borderRadius: '8px' }} className="bg-rose-500/10 border border-rose-500/20">
            <Route className="h-4 w-4 text-rose-400" />
          </div>
          <div>
            <span className="font-mono text-xs font-bold text-slate-200">
              bin/rails routes
            </span>
            <span className="text-slate-500 text-xs ml-2 font-mono">
              ({routes.length})
            </span>
          </div>
        </div>

        <div style={{ gap: '10px' }} className="flex items-center">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-2.5 top-2 h-3.5 w-3.5 text-slate-500" />
            <input
              type="text"
              placeholder="Filtrar..."
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              style={{ padding: '6px 10px 6px 30px', fontSize: '11px', width: '120px', borderRadius: '8px' }}
              className="bg-slate-950/80 border border-slate-800 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-rose-500/40 transition-colors"
            />
          </div>

          {/* Verb filter */}
          <select
            value={verbFilter}
            onChange={(e) => setVerbFilter(e.target.value)}
            style={{ padding: '6px 10px', fontSize: '11px', borderRadius: '8px' }}
            className="bg-slate-950/80 border border-slate-800 text-slate-300 focus:outline-none focus:border-rose-500/40 font-mono cursor-pointer"
          >
            {verbs.map(v => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>
        </div>
      </div>

      {/* ── Routes Table ── */}
      <div className="flex-1 overflow-auto bg-slate-950/50 text-xs">
        {routes.length === 0 ? (
          <div style={{ padding: '40px 20px', gap: '12px' }} className="h-full flex flex-col items-center justify-center text-slate-500">
            <Database className="h-8 w-8 opacity-40" />
            <p className="text-xs text-center leading-relaxed">
              Nenhuma rota gerada ainda.<br />
              Escreva a DSL no editor.
            </p>
          </div>
        ) : filteredRoutes.length === 0 ? (
          <div style={{ padding: '32px' }} className="text-center text-slate-500 text-xs">
            Nenhuma rota corresponde ao filtro.
          </div>
        ) : (
          <table className="w-full text-left border-collapse font-mono">
            <thead className="sticky top-0 z-10">
              <tr className="bg-slate-900/90 border-b border-white/10 text-[10px] text-slate-400 uppercase tracking-wider">
                <th style={{ padding: '12px 16px' }}>Helper</th>
                <th style={{ padding: '12px 16px' }}>Verb</th>
                <th style={{ padding: '12px 16px' }}>URI Pattern</th>
                <th style={{ padding: '12px 16px' }}>Controller#Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredRoutes.map((r, idx) => (
                <tr
                  key={idx}
                  className={`border-b border-white/[0.04] hover:bg-slate-800/40 transition-colors ${
                    idx % 2 === 0 ? '' : 'bg-slate-900/30'
                  }`}
                >
                  <td style={{ padding: '10px 16px' }}>
                    {r.helperName ? (
                      <span className="text-amber-300 font-semibold">{r.helperName}</span>
                    ) : (
                      <span className="text-slate-600">—</span>
                    )}
                  </td>
                  <td style={{ padding: '10px 16px' }}>
                    <span style={{ padding: '3px 8px', borderRadius: '6px' }} className={`inline-flex items-center text-[10px] font-bold ${
                      VERB_STYLES[r.verb] || 'text-slate-400'
                    }`}>
                      {r.verb}
                    </span>
                  </td>
                  <td style={{ padding: '10px 16px' }} className="text-rose-300 font-semibold">
                    {r.path}
                  </td>
                  <td style={{ padding: '10px 16px' }} className="text-slate-300">
                    {r.controllerAction}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

    </div>
  );
}
