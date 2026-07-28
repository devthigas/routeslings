/**
 * Exercises dataset for Rails Routeslings
 * Interactive collection of Rails Routing exercises ordered by difficulty.
 */

export const EXERCISES = [
  {
    id: 'routes01_root',
    title: '01. Rota Raiz (Root Route)',
    difficulty: 'Iniciante',
    category: 'Básico',
    summary: 'Aprenda a configurar a landing page principal da sua aplicação Rails usando root.',
    instructions: `Bem-vindo ao **Rails Routeslings**! 🚀

No Ruby on Rails, a rota principal (disparada quando o usuário acessa a URL raiz \`/\`) é configurada através do método \`root\`.

### 📋 Objetivo:
Configure a rota raiz da sua aplicação para apontar para a action \`home\` do controller \`pages\`.

### 💡 Exemplo da API Rails:
\`\`\`ruby
Rails.application.routes.draw do
  root to: 'pages#home'
  # Ou a forma abreviada:
  # root 'pages#home'
end
\`\`\``,
    apiDocs: [
      { name: 'root', syntax: "root to: 'controller#action'", description: 'Define a rota raiz / da aplicação.' }
    ],
    initialCode: `Rails.application.routes.draw do
  # I AM NOT DONE
  # Escreva a rota raiz abaixo:
  
end`,
    solutionCode: `Rails.application.routes.draw do
  root to: 'pages#home'
end`,
    hint: "Use `root to: 'pages#home'` ou `root 'pages#home'` dentro do bloco routes.draw.",
    tests: [
      {
        verb: 'GET',
        path: '/',
        controllerAction: 'pages#home',
        helperName: 'root_path',
        description: 'GET / deve mapear para pages#home (root_path)'
      }
    ]
  },
  {
    id: 'routes02_basic_http',
    title: '02. Verbos HTTP Individuais (GET & POST)',
    difficulty: 'Iniciante',
    category: 'Básico',
    summary: 'Mapeie caminhos de URL específicos para controllers usando os verbos get e post.',
    instructions: `Além de recursos RESTful completos, o Rails permite definir rotas HTTP diretas utilizando métodos como \`get\`, \`post\`, \`patch\`, \`put\` e \`delete\`.

### 📋 Objetivo:
1. Crie uma rota **GET** \`/sobre\` apontando para \`pages#about\`.
2. Crie uma rota **GET** \`/termos\` apontando para \`pages#terms\`.
3. Crie uma rota **POST** \`/contato\` apontando para \`contacts#create\` com o nome do helper de rota definido como \`contact_us\`.

### 💡 Exemplo da API Rails:
\`\`\`ruby
get 'faq', to: 'pages#faq'
post 'feedback', to: 'feedback#create', as: :send_feedback
\`\`\``,
    apiDocs: [
      { name: 'get', syntax: "get 'path', to: 'controller#action'", description: 'Define uma rota HTTP GET.' },
      { name: 'post', syntax: "post 'path', to: 'controller#action', as: :name", description: 'Define uma rota HTTP POST com alias opcional.' }
    ],
    initialCode: `Rails.application.routes.draw do
  # I AM NOT DONE
  # 1. GET /sobre -> pages#about
  

  # 2. GET /termos -> pages#terms
  

  # 3. POST /contato -> contacts#create (helper: contact_us)
  
end`,
    solutionCode: `Rails.application.routes.draw do
  get 'sobre', to: 'pages#about'
  get 'termos', to: 'pages#terms'
  post 'contato', to: 'contacts#create', as: :contact_us
end`,
    hint: "Lembre-se de usar `as: :contact_us` na rota POST para definir o prefixo do path helper (`contact_us_path`).",
    tests: [
      { verb: 'GET', path: '/sobre', controllerAction: 'pages#about', description: 'GET /sobre -> pages#about' },
      { verb: 'GET', path: '/termos', controllerAction: 'pages#terms', description: 'GET /termos -> pages#terms' },
      { verb: 'POST', path: '/contato', controllerAction: 'contacts#create', helperName: 'contact_us_path', description: 'POST /contato -> contacts#create (contact_us_path)' }
    ]
  },
  {
    id: 'routes03_resources',
    title: '03. Recurso RESTful Completo (resources)',
    difficulty: 'Iniciante',
    category: 'Resourceful',
    summary: 'Aprenda como a mágica do resources cria as 7 rotas RESTful padrão do Rails em 1 única linha.',
    instructions: `O padrão REST no Rails mapeia requisições HTTP para as 7 ações padrão do controller: \`index\`, \`new\`, \`create\`, \`show\`, \`edit\`, \`update\` e \`destroy\`.

Com o método \`resources :artigos\` (ou em inglês \`resources :articles\`), o Rails gera automaticamente essas 7 rotas!

### 📋 Objetivo:
Declare o recurso RESTful para \`:articles\`.

### 💡 Tabela de Rotas Geradas:
- \`GET /articles\` -> \`articles#index\` (\`articles_path\`)
- \`POST /articles\` -> \`articles#create\` (\`articles_path\`)
- \`GET /articles/new\` -> \`articles#new\` (\`new_article_path\`)
- \`GET /articles/:id\` -> \`articles#show\` (\`article_path\`)
- \`GET /articles/:id/edit\` -> \`articles#edit\` (\`edit_article_path\`)
- \`PATCH/PUT /articles/:id\` -> \`articles#update\` (\`article_path\`)
- \`DELETE /articles/:id\` -> \`articles#destroy\` (\`article_path\`)`,
    apiDocs: [
      { name: 'resources', syntax: 'resources :articles', description: 'Gera 7 rotas RESTful padrão para o recurso plural especificado.' }
    ],
    initialCode: `Rails.application.routes.draw do
  # I AM NOT DONE
  # Declare o recurso articles:
  
end`,
    solutionCode: `Rails.application.routes.draw do
  resources :articles
end`,
    hint: "Use apenas `resources :articles`.",
    tests: [
      { verb: 'GET', path: '/articles', controllerAction: 'articles#index', helperName: 'articles_path', description: 'GET /articles -> articles#index' },
      { verb: 'POST', path: '/articles', controllerAction: 'articles#create', description: 'POST /articles -> articles#create' },
      { verb: 'GET', path: '/articles/new', controllerAction: 'articles#new', helperName: 'new_article_path', description: 'GET /articles/new -> articles#new' },
      { verb: 'GET', path: '/articles/:id', controllerAction: 'articles#show', helperName: 'article_path', description: 'GET /articles/:id -> articles#show' },
      { verb: 'GET', path: '/articles/:id/edit', controllerAction: 'articles#edit', helperName: 'edit_article_path', description: 'GET /articles/:id/edit -> articles#edit' },
      { verb: 'PATCH', path: '/articles/:id', controllerAction: 'articles#update', description: 'PATCH /articles/:id -> articles#update' },
      { verb: 'DELETE', path: '/articles/:id', controllerAction: 'articles#destroy', description: 'DELETE /articles/:id -> articles#destroy' }
    ]
  },
  {
    id: 'routes04_restricting',
    title: '04. Restringindo Ações (only e except)',
    difficulty: 'Intermediário',
    category: 'Resourceful',
    summary: 'Limite as rotas geradas por um recurso utilizando as opções only ou except.',
    instructions: `Em muitas aplicações, nem todo recurso precisa de todas as 7 rotas RESTful. Por exemplo, uma API pode expor apenas leitura, ou impedir a deleção de registros.

As opções \`only\` e \`except\` aceitam um array de símbolos com os nomes das ações.

### 📋 Objetivo:
1. Declare o recurso \`:posts\` limitado apenas às ações \`:index\` e \`:show\`.
2. Declare o recurso \`:comments\` contendo todas as ações, **exceto** \`:destroy\`.

### 💡 Exemplo da API Rails:
\`\`\`ruby
resources :products, only: [:index, :show]
resources :orders, except: [:destroy]
\`\`\``,
    apiDocs: [
      { name: 'only', syntax: 'resources :posts, only: [:index, :show]', description: 'Gera apenas as rotas especificadas no array.' },
      { name: 'except', syntax: 'resources :comments, except: [:destroy]', description: 'Gera todas as rotas exceto as listadas no array.' }
    ],
    initialCode: `Rails.application.routes.draw do
  # I AM NOT DONE
  # 1. :posts apenas index e show
  

  # 2. :comments tudo exceto destroy
  
end`,
    solutionCode: `Rails.application.routes.draw do
  resources :posts, only: [:index, :show]
  resources :comments, except: [:destroy]
end`,
    hint: "Utilize `only: [:index, :show]` para posts e `except: [:destroy]` para comments.",
    tests: [
      { verb: 'GET', path: '/posts', controllerAction: 'posts#index', description: 'GET /posts -> posts#index' },
      { verb: 'GET', path: '/posts/:id', controllerAction: 'posts#show', description: 'GET /posts/:id -> posts#show' },
      { verb: 'GET', path: '/comments', controllerAction: 'comments#index', description: 'GET /comments -> comments#index' },
      { verb: 'POST', path: '/comments', controllerAction: 'comments#create', description: 'POST /comments -> comments#create' }
    ]
  },
  {
    id: 'routes05_singular_resource',
    title: '05. Recurso Singular (resource vs resources)',
    difficulty: 'Intermediário',
    category: 'Resourceful',
    summary: 'Utilize resource no singular para recursos onde não há parâmetro de ID na URL (ex: o perfil do usuário logado).',
    instructions: `Quando um recurso pode ser visualizado sem a necessidade de um ID na URL (como o perfil do usuário atualmente autenticado ou a configuração da conta), usamos \`resource\` (no singular!).

Diferenças principais do \`resource\` singular:
- A URL é \`/profile\` em vez de \`/profiles/:id\`.
- Não existe ação \`index\`.
- Aponta para o controller no plural (\`profiles_controller.rb\`) por padrão.

### 📋 Objetivo:
Declare o recurso singular para \`:profile\`.

### 💡 Exemplo da API Rails:
\`\`\`ruby
resource :profile
\`\`\``,
    apiDocs: [
      { name: 'resource', syntax: 'resource :profile', description: 'Gera rotas para um recurso singular (sem ID na URL, sem ação index).' }
    ],
    initialCode: `Rails.application.routes.draw do
  # I AM NOT DONE
  # Declare o recurso singular profile:
  
end`,
    solutionCode: `Rails.application.routes.draw do
  resource :profile
end`,
    hint: "Use `resource :profile` (no singular). Repare que não há rota de index nem :id no caminho /profile.",
    tests: [
      { verb: 'GET', path: '/profile', controllerAction: 'profiles#show', helperName: 'profile_path', description: 'GET /profile -> profiles#show' },
      { verb: 'GET', path: '/profile/new', controllerAction: 'profiles#new', helperName: 'new_profile_path', description: 'GET /profile/new -> profiles#new' },
      { verb: 'GET', path: '/profile/edit', controllerAction: 'profiles#edit', helperName: 'edit_profile_path', description: 'GET /profile/edit -> profiles#edit' },
      { verb: 'PATCH', path: '/profile', controllerAction: 'profiles#update', description: 'PATCH /profile -> profiles#update' }
    ]
  },
  {
    id: 'routes06_nested_resources',
    title: '06. Recursos Aninhados (Nested Resources)',
    difficulty: 'Intermediário',
    category: 'Avançado',
    summary: 'Relacione recursos na URL criando hierarquias como /articles/:article_id/comments.',
    instructions: `É comum termos recursos que pertencem a outros recursos (relacionamentos 1-N). No Rails, você pode aninhar rotas declarando um recurso dentro do bloco \`do ... end\` de outro.

### 📋 Objetivo:
Aninhe o recurso \`:comments\` dentro de \`:articles\`.

### 💡 Exemplo da API Rails:
\`\`\`ruby
resources :magazines do
  resources :ads
end
\`\`\`

A rota do comentário gerará URLs como:
- \`GET /articles/:article_id/comments\` -> \`comments#index\`
- \`GET /articles/:article_id/comments/new\` -> \`comments#new\``,
    apiDocs: [
      { name: 'nested resources', syntax: "resources :articles do\n  resources :comments\nend", description: 'Cria URLs hierárquicas onde o recurso filho herda o ID do pai.' }
    ],
    initialCode: `Rails.application.routes.draw do
  # I AM NOT DONE
  # Declare :comments aninhado em :articles
  
end`,
    solutionCode: `Rails.application.routes.draw do
  resources :articles do
    resources :comments
  end
end`,
    hint: "Abra um bloco `do ... end` em `resources :articles` e coloque `resources :comments` dentro.",
    tests: [
      { verb: 'GET', path: '/articles', controllerAction: 'articles#index', description: 'GET /articles -> articles#index' },
      { verb: 'GET', path: '/articles/:article_id/comments', controllerAction: 'comments#index', helperName: 'article_comments_path', description: 'GET /articles/:article_id/comments -> comments#index' },
      { verb: 'GET', path: '/articles/:article_id/comments/new', controllerAction: 'comments#new', helperName: 'new_article_comment_path', description: 'GET /articles/:article_id/comments/new -> comments#new' }
    ]
  },
  {
    id: 'routes07_shallow_nesting',
    title: '07. Aninhamento Raso (Shallow Nesting)',
    difficulty: 'Avançado',
    category: 'Avançado',
    summary: 'Evite URLs profundamente aninhadas desnecessárias usando shallow: true.',
    instructions: `Aninhar recursos é ótimo para \`index\`, \`create\` e \`new\` (onde o ID do pai é necessário). Porém, para ações membros como \`show\`, \`edit\`, \`update\` e \`destroy\`, o ID do próprio filho é único e suficiente.

Para evitar caminhos longos como \`/articles/1/comments/2/edit\`, usamos **Shallow Nesting**!

Com \`shallow: true\`:
- \`GET /articles/:article_id/comments\` (permanece aninhado)
- \`GET /comments/:id/edit\` (fica raso/direto!)

### 📋 Objetivo:
Declare o recurso \`:articles\` aninhando \`:comments\` com a opção \`shallow: true\`.

### 💡 Exemplo da API Rails:
\`\`\`ruby
resources :articles, shallow: true do
  resources :comments
end
\`\`\``,
    apiDocs: [
      { name: 'shallow', syntax: 'resources :articles, shallow: true do ... end', description: 'Abreviatura que simplifica as URLs de ações que já possuem ID único.' }
    ],
    initialCode: `Rails.application.routes.draw do
  # I AM NOT DONE
  # Declare :articles aninhando :comments com shallow: true
  
end`,
    solutionCode: `Rails.application.routes.draw do
  resources :articles, shallow: true do
    resources :comments
  end
end`,
    hint: "Passe `shallow: true` como opção no recurso pai `resources :articles, shallow: true do`.",
    tests: [
      { verb: 'GET', path: '/articles/:article_id/comments', controllerAction: 'comments#index', description: 'GET /articles/:article_id/comments -> comments#index' },
      { verb: 'GET', path: '/comments/:id', controllerAction: 'comments#show', helperName: 'comment_path', description: 'GET /comments/:id -> comments#show (raso!)' },
      { verb: 'GET', path: '/comments/:id/edit', controllerAction: 'comments#edit', helperName: 'edit_comment_path', description: 'GET /comments/:id/edit -> comments#edit (raso!)' }
    ]
  },
  {
    id: 'routes08_custom_member_collection',
    title: '08. Ações Customizadas (member & collection)',
    difficulty: 'Avançado',
    category: 'Resourceful',
    summary: 'Adicione rotas extras além das 7 padrão usando blocos member (com :id) e collection (sem :id).',
    instructions: `Se as 7 ações padrão não forem suficientes, você pode adicionar ações adicionais ao seu recurso:
- **member**: Atua sobre um item específico (requer \`:id\` na URL, ex: \`/articles/:id/preview\`).
- **collection**: Atua sobre a coleção inteira (sem \`:id\` na URL, ex: \`/articles/search\`).

### 📋 Objetivo:
No recurso \`:articles\`:
1. Adicione uma rota **POST** \`:publish\` dentro de um bloco \`member\`.
2. Adicione uma rota **GET** \`:search\` dentro de um bloco \`collection\`.

### 💡 Exemplo da API Rails:
\`\`\`ruby
resources :photos do
  member do
    get :preview
  end
  collection do
    get :search
  end
end
\`\`\``,
    apiDocs: [
      { name: 'member', syntax: "member do\n  post :publish\nend", description: 'Adiciona rotas customizadas operando sobre um recurso específico (contém :id).' },
      { name: 'collection', syntax: "collection do\n  get :search\nend", description: 'Adiciona rotas customizadas operando sobre o grupo/coleção inteira.' }
    ],
    initialCode: `Rails.application.routes.draw do
  # I AM NOT DONE
  # Declare :articles com member (post :publish) e collection (get :search)
  
end`,
    solutionCode: `Rails.application.routes.draw do
  resources :articles do
    member do
      post :publish
    end
    collection do
      get :search
    end
  end
end`,
    hint: "Defina os blocos `member do post :publish end` e `collection do get :search end` dentro de `resources :articles`.",
    tests: [
      { verb: 'POST', path: '/articles/:id/publish', controllerAction: 'articles#publish', helperName: 'publish_article_path', description: 'POST /articles/:id/publish -> articles#publish (member)' },
      { verb: 'GET', path: '/articles/search', controllerAction: 'articles#search', helperName: 'search_articles_path', description: 'GET /articles/search -> articles#search (collection)' }
    ]
  },
  {
    id: 'routes09_namespaces',
    title: '09. Namespaces Administrativos (namespace)',
    difficulty: 'Avançado',
    category: 'Organização',
    summary: 'Agrupe rotas para áreas como painéis administrativos com prefixo de caminho, módulo e helpers.',
    instructions: `Quando você quer isolar áreas da sua aplicação (ex: um painel administrativo \`/admin\`), o método \`namespace\` faz 3 coisas automaticamente:
1. Adiciona o prefixo no caminho da URL (\`/admin/...\`).
2. Mapeia para controllers dentro do módulo Ruby (\`Admin::...\` -> \`admin/users_controller.rb\`).
3. Adiciona o prefixo aos helpers de rota (\`admin_users_path\`).

### 📋 Objetivo:
Crie um namespace \`:admin\` que contenha o recurso \`:users\`.

### 💡 Exemplo da API Rails:
\`\`\`ruby
namespace :admin do
  resources :posts
end
\`\`\``,
    apiDocs: [
      { name: 'namespace', syntax: "namespace :admin do\n  resources :users\nend", description: 'Organiza rotas sob o mesmo prefixo de URL, módulo de controller e helper.' }
    ],
    initialCode: `Rails.application.routes.draw do
  # I AM NOT DONE
  # Crie o namespace :admin contendo resources :users
  
end`,
    solutionCode: `Rails.application.routes.draw do
  namespace :admin do
    resources :users
  end
end`,
    hint: "Use `namespace :admin do resources :users end`.",
    tests: [
      { verb: 'GET', path: '/admin/users', controllerAction: 'admin/users#index', helperName: 'admin_users_path', description: 'GET /admin/users -> admin/users#index' },
      { verb: 'GET', path: '/admin/users/:id', controllerAction: 'admin/users#show', helperName: 'admin_user_path', description: 'GET /admin/users/:id -> admin/users#show' }
    ]
  },
  {
    id: 'routes10_scopes',
    title: '10. Escopos Flexíveis (scope module & path)',
    difficulty: 'Avançado',
    category: 'Organização',
    summary: 'Controle separadamente o caminho da URL e os módulos dos controllers usando scope.',
    instructions: `Diferente do \`namespace\` (que altera caminho, módulo e helper ao mesmo tempo), o método \`scope\` permite customizar cada aspecto individualmente:
- \`scope module: 'api/v1'\` -> altera apenas a pasta/módulo dos controllers sem mudar a URL.
- \`scope path: '/v1'\` -> altera apenas o caminho da URL.

### 📋 Objetivo:
Crie um escopo configurado com \`path: '/api/v1'\` e \`module: 'v1'\` contendo o recurso \`:products\`.

### 💡 Exemplo da API Rails:
\`\`\`ruby
scope path: '/api/v1', module: 'v1' do
  resources :products
end
\`\`\``,
    apiDocs: [
      { name: 'scope', syntax: "scope path: '/api/v1', module: 'v1' do ... end", description: 'Aplica alterações granulares nos caminhos ou módulos sem forçar um namespace completo.' }
    ],
    initialCode: `Rails.application.routes.draw do
  # I AM NOT DONE
  # Crie o scope com path: '/api/v1' e module: 'v1' contendo resources :products
  
end`,
    solutionCode: `Rails.application.routes.draw do
  scope path: '/api/v1', module: 'v1' do
    resources :products
  end
end`,
    hint: "Passe as opções `path: '/api/v1', module: 'v1'` para o método `scope`.",
    tests: [
      { verb: 'GET', path: '/api/v1/products', controllerAction: 'v1/products#index', helperName: 'products_path', description: 'GET /api/v1/products -> v1/products#index' }
    ]
  },
  {
    id: 'routes11_constraints',
    title: '11. Restrições de Parâmetros (Constraints)',
    difficulty: 'Avançado',
    category: 'Segurança & Validação',
    summary: 'Valide parâmetros da URL com expressões regulares diretamente no arquivo de rotas.',
    instructions: `Você pode validar o formato de parâmetros da URL (como obrigatoriamente aceitar apenas números no \`:id\`) utilizando a opção \`constraints\`.

Se o parâmetro enviado na URL não corresponder à expressão regular, o Rails ignora a rota e retorna 404.

### 📋 Objetivo:
Crie uma rota **GET** \`/posts/:id\` apontando para \`posts#show\` adicionando uma restrição no parâmetro \`:id\` para aceitar apenas dígitos numéricos (\`/\\d+/\`).

### 💡 Exemplo da API Rails:
\`\`\`ruby
get 'users/:id', to: 'users#show', constraints: { id: /\\d+/ }
\`\`\``,
    apiDocs: [
      { name: 'constraints', syntax: "get 'posts/:id', to: 'posts#show', constraints: { id: /\\d+/ }", description: 'Aplica validações de regex aos parâmetros dinâmicos da rota.' }
    ],
    initialCode: `Rails.application.routes.draw do
  # I AM NOT DONE
  # GET /posts/:id -> posts#show com restrição id: /\\d+/
  
end`,
    solutionCode: `Rails.application.routes.draw do
  get 'posts/:id', to: 'posts#show', constraints: { id: /\\d+/ }
end`,
    hint: "Adicione `constraints: { id: /\\d+/ }` ao final da declaração da rota `get 'posts/:id', to: 'posts#show'`.",
    tests: [
      { verb: 'GET', path: '/posts/:id', controllerAction: 'posts#show', description: 'GET /posts/:id -> posts#show com validação de dígitos no id' }
    ]
  },
  {
    id: 'routes12_redirects_concerns',
    title: '12. Concerns e Redirecionamento (concerns & redirect)',
    difficulty: 'Mestre',
    category: 'Arquitetura',
    summary: 'Reutilize sub-rotas DRY através de concerns e redirecione URLs legadas com redirect.',
    instructions: `No Rails Routing API:
1. **Concerns**: Permitem definir sub-rotas reutilizáveis (como permitir comentários ou curtidas) e aplicá-las em múltiplos recursos usando \`concerns :commentable\`.
2. **Redirect**: Permite redirecionar uma URL antiga para uma nova rota diretamente nas rotas.

### 📋 Objetivo:
1. Defina um concern chamado \`:commentable\` que contém \`resources :comments\`.
2. Aplique o concern \`:commentable\` no recurso \`:articles\` usando a opção \`concerns: :commentable\`.
3. Defina uma rota **GET** \`/blog\` que redireciona para \`/articles\` usando \`redirect('/articles')\`.

### 💡 Exemplo da API Rails:
\`\`\`ruby
concern :imageable do
  resources :images
end

resources :products, concerns: :imageable
get '/old_path', to: redirect('/new_path')
\`\`\``,
    apiDocs: [
      { name: 'concern', syntax: "concern :commentable do\n  resources :comments\nend", description: 'Declara um bloco de rotas reutilizável.' },
      { name: 'redirect', syntax: "get '/blog', to: redirect('/articles')", description: 'Executa um redirecionamento HTTP direto no roteador.' }
    ],
    initialCode: `Rails.application.routes.draw do
  # I AM NOT DONE
  # 1. Defina o concern :commentable
  

  # 2. Aplique no recurso :articles
  

  # 3. Redirecione GET /blog -> /articles
  
end`,
    solutionCode: `Rails.application.routes.draw do
  concern :commentable do
    resources :comments
  end

  resources :articles, concerns: :commentable
  get '/blog', to: redirect('/articles')
end`,
    hint: "Defina `concern :commentable do resources :comments end`, passe `concerns: :commentable` para `:articles` e use `to: redirect('/articles')` na rota `/blog`.",
    tests: [
      { verb: 'GET', path: '/articles/:article_id/comments', controllerAction: 'comments#index', description: 'GET /articles/:article_id/comments -> concern aplicou comments aninhado' },
      { verb: 'GET', path: '/blog', controllerAction: "redirect('/articles')", description: 'GET /blog redireciona para /articles' }
    ]
  },
  {
    id: 'routes13_master_challenge',
    title: '13. Desafio Mestre Rails Router',
    difficulty: 'Mestre',
    category: 'Desafio Final',
    summary: 'Combine namespace, recursos rasos, ações de membro e rota raiz em um arquivo de rotas completo de produção!',
    instructions: `🏆 **DESAFIO FINAL MASTER** 🏆

Demostre seu domínio absoluto da API do Rails Router construindo uma estrutura completa de nível de produção!

### 📋 Requisitos:
1. Define a rota **root** apontando para \`home#index\`.
2. Cria um namespace \`:admin\` que possui \`resources :users\`.
3. Cria \`resources :articles\` com **shallow nesting** para \`resources :comments\`.
4. Dentro de \`resources :articles\`, adicione uma ação de membro **POST** \`:like\`.

Combine todos esses conceitos mantendo o arquivo limpo e bem formatado!`,
    apiDocs: [
      { name: 'Rails Router Complete DSL', syntax: 'root + namespace + resources + shallow + member', description: 'Estrutura completa das rotas Rails em produção.' }
    ],
    initialCode: `Rails.application.routes.draw do
  # I AM NOT DONE
  # 1. Rota Root -> home#index
  

  # 2. Namespace :admin -> resources :users
  

  # 3. Resources :articles (com shallow nesting para :comments e member post :like)
  
end`,
    solutionCode: `Rails.application.routes.draw do
  root to: 'home#index'

  namespace :admin do
    resources :users
  end

  resources :articles, shallow: true do
    member do
      post :like
    end
    resources :comments
  end
end`,
    hint: "Junte `root to: 'home#index'`, `namespace :admin do resources :users end` e `resources :articles, shallow: true do member do post :like end; resources :comments end`.",
    tests: [
      { verb: 'GET', path: '/', controllerAction: 'home#index', helperName: 'root_path', description: 'GET / -> home#index' },
      { verb: 'GET', path: '/admin/users', controllerAction: 'admin/users#index', helperName: 'admin_users_path', description: 'GET /admin/users -> admin/users#index' },
      { verb: 'POST', path: '/articles/:id/like', controllerAction: 'articles#like', helperName: 'like_article_path', description: 'POST /articles/:id/like -> articles#like (member)' },
      { verb: 'GET', path: '/comments/:id', controllerAction: 'comments#show', helperName: 'comment_path', description: 'GET /comments/:id -> comments#show (shallow)' }
    ]
  }
];
