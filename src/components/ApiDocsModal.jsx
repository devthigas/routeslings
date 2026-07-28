import React, { useState } from 'react';
import { X, BookOpen, Search, Code, ExternalLink, Shield, Layers, Compass } from 'lucide-react';

export function ApiDocsModal({ isOpen, onClose }) {
  const [filter, setFilter] = useState('');

  if (!isOpen) return null;

  const docs = [
    {
      category: 'Básico & HTTP',
      items: [
        {
          name: 'root',
          syntax: "root to: 'controller#action'",
          desc: "Define a rota principal / da aplicação Rails. Equivalente a get '/', to: 'controller#action', as: :root."
        },
        {
          name: 'get / post / patch / put / delete',
          syntax: "get 'sobre', to: 'pages#about', as: :about",
          desc: "Define rotas HTTP diretas. A opção 'as:' define o prefixo do path helper (ex: about_path)."
        },
        {
          name: 'match',
          syntax: "match 'contact', to: 'contacts#process', via: [:get, :post]",
          desc: "Mapeia múltiplos verbos HTTP para a mesma ação de controller."
        }
      ]
    },
    {
      category: 'Resourceful Routing',
      items: [
        {
          name: 'resources',
          syntax: 'resources :articles',
          desc: 'Cria as 7 rotas RESTful padrão (index, create, new, edit, show, update, destroy) operando em coleções plurais.'
        },
        {
          name: 'resource (singular)',
          syntax: 'resource :profile',
          desc: 'Cria rotas para recursos onde não há ID na URL (ex: perfil do próprio usuário). Não possui ação index.'
        },
        {
          name: 'only / except',
          syntax: 'resources :posts, only: [:index, :show]',
          desc: 'Restringe quais rotas RESTful serão geradas pelo roteador.'
        },
        {
          name: 'shallow nesting',
          syntax: 'resources :articles, shallow: true do resources :comments end',
          desc: 'Simplifica URLs de membros (show/edit/update/destroy) removendo o ID do pai quando não for necessário.'
        }
      ]
    },
    {
      category: 'Custom Actions (Member & Collection)',
      items: [
        {
          name: 'member',
          syntax: "member do\n  post :publish\nend",
          desc: 'Adiciona rotas que atuam sobre um recurso específico (contém :id na URL, ex: /articles/:id/publish).'
        },
        {
          name: 'collection',
          syntax: "collection do\n  get :search\nend",
          desc: 'Adiciona rotas que atuam sobre a coleção inteira (sem :id na URL, ex: /articles/search).'
        }
      ]
    },
    {
      category: 'Namespaces & Scopes',
      items: [
        {
          name: 'namespace',
          syntax: "namespace :admin do\n  resources :users\nend",
          desc: 'Adiciona prefixo na URL (/admin), módulo de controller (Admin::) e prefixo nos helpers (admin_users_path).'
        },
        {
          name: 'scope',
          syntax: "scope path: '/api/v1', module: 'v1' do\n  resources :products\nend",
          desc: 'Aplica customizações granulares de URL (path), módulo (module) ou helpers (as) sem forçar namespace completo.'
        }
      ]
    },
    {
      category: 'Avançado & Concerns',
      items: [
        {
          name: 'constraints',
          syntax: "get 'posts/:id', to: 'posts#show', constraints: { id: /\\d+/ }",
          desc: 'Valida formato de parâmetros dinâmicos na URL com expressões regulares.'
        },
        {
          name: 'concern & concerns',
          syntax: "concern :commentable do\n  resources :comments\nend\nresources :posts, concerns: :commentable",
          desc: 'Declara e reutiliza blocos de rotas DRY em múltiplos recursos.'
        },
        {
          name: 'redirect',
          syntax: "get '/blog', to: redirect('/articles')",
          desc: 'Redireciona requisições diretamente na camada de roteamento do Rails.'
        }
      ]
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-slide-up">
      <div className="glass-panel w-full max-w-4xl max-h-[85vh] flex flex-col overflow-hidden border-rose-500/30 shadow-2xl">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between p-4 bg-slate-900/90 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-rose-500/20 text-rose-400 border border-rose-500/30">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                Guia Oficial API Rails Routing
                <span className="text-xs text-rose-400 font-mono bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20">
                  ActionDispatch::Routing::Mapper
                </span>
              </h2>
              <p className="text-xs text-slate-400">Referência completa de sintaxe e métodos para config/routes.rb</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="p-4 bg-slate-900/50 border-b border-slate-800">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
            <input
              type="text"
              placeholder="Buscar sintaxe, métodos (ex: resources, namespace, shallow)..."
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2 pl-9 pr-4 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-rose-500"
            />
          </div>
        </div>

        {/* Docs List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 text-xs bg-slate-950/80">
          {docs.map((section, sIdx) => {
            const matchingItems = section.items.filter(item => 
              item.name.toLowerCase().includes(filter.toLowerCase()) ||
              item.syntax.toLowerCase().includes(filter.toLowerCase()) ||
              item.desc.toLowerCase().includes(filter.toLowerCase())
            );

            if (matchingItems.length === 0) return null;

            return (
              <div key={sIdx} className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-rose-400 flex items-center gap-2 pb-1 border-b border-slate-800">
                  <Compass className="h-3.5 w-3.5" />
                  {section.category}
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {matchingItems.map((item, iIdx) => (
                    <div key={iIdx} className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2 hover:border-slate-700 transition-colors">
                      <div className="font-mono font-bold text-slate-200 text-xs text-rose-300">
                        {item.name}
                      </div>
                      <pre className="font-mono text-[11px] bg-slate-950 p-2 rounded border border-slate-800/80 text-amber-200 overflow-x-auto">
                        {item.syntax}
                      </pre>
                      <p className="text-[11px] text-slate-400 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Link */}
        <div className="p-3 bg-slate-900 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <span>Fonte Oficial: Ruby on Rails Routing Guide</span>
          <a
            href="https://guides.rubyonrails.org/routing.html"
            target="_blank"
            rel="noopener noreferrer"
            className="text-rose-400 hover:underline flex items-center gap-1 font-semibold"
          >
            <span>Documentation (rubyonrails.org)</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

      </div>
    </div>
  );
}
