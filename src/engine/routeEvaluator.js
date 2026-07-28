/**
 * Rails Route Evaluator Engine
 * Simulates Rails ActionDispatch::Routing::Mapper DSL logic in JavaScript.
 * Parses and evaluates `routes.rb` code and tests expected route mappings.
 */

export function parseRailsRoutes(code) {
  const routes = [];
  const errors = [];

  if (!code || typeof code !== 'string') {
    return { routes: [], errors: ['Código de rotas vazio ou inválido.'] };
  }

  // Check for "I AM NOT DONE" marker - exercise not attempted
  if (code.includes('I AM NOT DONE')) {
    return { routes: [], errors: [] };
  }

  // Clean code comments (# ...) but preserve # inside strings
  const cleanCode = code
    .split('\n')
    .map(line => {
      let inSingle = false;
      let inDouble = false;
      for (let j = 0; j < line.length; j++) {
        const ch = line[j];
        if (ch === "'" && !inDouble) {
          inSingle = !inSingle;
        } else if (ch === '"' && !inSingle) {
          inDouble = !inDouble;
        } else if (ch === '#' && !inSingle && !inDouble) {
          return line.substring(0, j);
        }
      }
      return line;
    })
    .join('\n');

  try {
    const lines = cleanCode.split('\n');
    const stack = [{
      type: 'root',
      pathPrefix: '',
      modulePrefix: '',
      namePrefix: '',
      shallow: false,
      resourceName: null,
      singularName: null,
    }];

    const concerns = {};

    let i = 0;
    while (i < lines.length) {
      const line = lines[i].trim();
      if (!line || line.startsWith('Rails.application.routes.draw') || line === 'end') {
        if (line === 'end' && stack.length > 1) {
          stack.pop();
        }
        i++;
        continue;
      }

      const currentScope = stack[stack.length - 1];

      // 1. root 'controller#action' or root to: 'controller#action'
      if (line.startsWith('root')) {
        let target = '';
        const matchTo = line.match(/root\s+(?:to:\s*)?['"]([^'"]+)['"]/);
        if (matchTo) {
          target = matchTo[1];
        }
        if (target) {
          const controllerAction = resolveControllerAction(target, currentScope.modulePrefix);
          routes.push({
            verb: 'GET',
            path: formatPath(currentScope.pathPrefix || '/'),
            controllerAction,
            helperName: currentScope.namePrefix
              ? `${currentScope.namePrefix}_root_path`
              : 'root_path'
          });
        }
        i++;
        continue;
      }

      // 2. concern :name do ... end
      const concernMatch = line.match(/concern\s+:(\w+)\s+do/);
      if (concernMatch) {
        const concernName = concernMatch[1];
        const concernLines = [];
        let depth = 1;
        i++;
        while (i < lines.length && depth > 0) {
          const subLine = lines[i].trim();
          if (subLine.endsWith('do')) depth++;
          if (subLine === 'end') depth--;
          if (depth > 0) concernLines.push(lines[i]);
          i++;
        }
        concerns[concernName] = concernLines;
        continue;
      }

      // 3. concerns :name (inline usage)
      const concernsUseMatch = line.match(/concerns\s+:(\w+)/);
      if (concernsUseMatch) {
        const concernName = concernsUseMatch[1];
        if (concerns[concernName]) {
          const cRoutes = parseConcernBlock(concerns[concernName], currentScope, concerns);
          routes.push(...cRoutes);
        }
        i++;
        continue;
      }

      // 4. Custom HTTP Verbs: get, post, patch, put, delete, match
      const httpVerbMatch = line.match(/^(get|post|patch|put|delete|match)\s+['"]([^'"]+)['"]/);
      if (httpVerbMatch) {
        const verbStr = httpVerbMatch[1].toUpperCase();
        const rawPath = httpVerbMatch[2];

        // Extract to: 'controller#action'
        const toMatch = line.match(/to:\s*['"]([^'"]+)['"]/);
        let target = toMatch ? toMatch[1] : null;

        // Extract as: :name or as: 'name'
        const asMatch = line.match(/as:\s*:(\w+)/) || line.match(/as:\s*['"]([^'"]+)['"]/);
        const asName = asMatch ? asMatch[1] : null;

        // Extract constraints: { ... }
        const constraintsMatch = line.match(/constraints:\s*\{([^}]+)\}/);
        const constraintsStr = constraintsMatch ? constraintsMatch[1] : null;

        // Check if redirect
        let isRedirect = false;
        if (line.includes('redirect(')) {
          const redMatch = line.match(/redirect\(['"]([^'"]+)['"]\)/);
          target = redMatch ? `redirect('${redMatch[1]}')` : 'redirect';
          isRedirect = true;
        }

        if (!target && !isRedirect) {
          if (rawPath.includes('#')) {
            target = rawPath;
          } else {
            const clean = rawPath.replace(/^\//, '');
            target = `${clean}#index`;
          }
        }

        const verbs = verbStr === 'MATCH' ? ['GET', 'POST', 'PATCH', 'PUT', 'DELETE'] : [verbStr];
        const fullPath = combinePaths(currentScope.pathPrefix, rawPath);
        const controllerAction = isRedirect ? target : resolveControllerAction(target, currentScope.modulePrefix);

        let helper = '';
        if (asName) {
          helper = formatHelper(currentScope.namePrefix, asName);
        } else if (!isRedirect && rawPath) {
          const pathClean = rawPath.replace(/^\//, '').replace(/\/:.*/, '').replace(/\//g, '_');
          if (pathClean) helper = formatHelper(currentScope.namePrefix, pathClean);
        }

        verbs.forEach(v => {
          routes.push({
            verb: v,
            path: formatPath(fullPath),
            controllerAction,
            helperName: helper,
            constraints: parseConstraints(constraintsStr)
          });
        });
        i++;
        continue;
      }

      // 5. namespace :admin do
      const nsMatch = line.match(/namespace\s+:(\w+)\s+do/);
      if (nsMatch) {
        const ns = nsMatch[1];
        stack.push({
          type: 'namespace',
          pathPrefix: combinePaths(currentScope.pathPrefix, `/${ns}`),
          modulePrefix: currentScope.modulePrefix ? `${currentScope.modulePrefix}/${ns}` : ns,
          namePrefix: currentScope.namePrefix ? `${currentScope.namePrefix}_${ns}` : ns,
          shallow: currentScope.shallow,
          resourceName: null,
          singularName: null,
        });
        i++;
        continue;
      }

      // 6. scope module: 'v1', path: '/api' do or scope '/admin' do
      const scopeMatch = line.match(/scope\s+(.*?)\s+do/);
      if (scopeMatch) {
        const scopeArgs = scopeMatch[1];
        let pathAdd = '';
        let moduleAdd = '';
        let nameAdd = '';

        const pathM = scopeArgs.match(/(?:path:\s*['"]([^'"]+)['"])|(?:^['"]([^'"]+)['"])/);
        if (pathM) pathAdd = pathM[1] || pathM[2];

        const modM = scopeArgs.match(/module:\s*['"]([^'"]+)['"]/);
        if (modM) moduleAdd = modM[1];

        const asM = scopeArgs.match(/as:\s*[:'"]([^'"]+)['"]/);
        if (asM) nameAdd = asM[1];

        stack.push({
          type: 'scope',
          pathPrefix: combinePaths(currentScope.pathPrefix, pathAdd),
          modulePrefix: moduleAdd ? (currentScope.modulePrefix ? `${currentScope.modulePrefix}/${moduleAdd}` : moduleAdd) : currentScope.modulePrefix,
          namePrefix: nameAdd ? (currentScope.namePrefix ? `${currentScope.namePrefix}_${nameAdd}` : nameAdd) : currentScope.namePrefix,
          shallow: currentScope.shallow,
          resourceName: null,
          singularName: null,
        });
        i++;
        continue;
      }

      // 7. resource :profile (Singular Resource)
      const singularResourceMatch = line.match(/resource\s+:(\w+)(?:\s*,\s*(.*))?/);
      if (singularResourceMatch && !line.startsWith('resources')) {
        const resName = singularResourceMatch[1];
        const resOptions = singularResourceMatch[2] || '';
        const isBlock = line.endsWith('do');

        const resRoutes = generateSingularResourceRoutes(resName, resOptions, currentScope);
        routes.push(...resRoutes);

        if (isBlock) {
          stack.push({
            type: 'singular_resource',
            parentName: resName,
            pathPrefix: combinePaths(currentScope.pathPrefix, `/${resName}`),
            modulePrefix: currentScope.modulePrefix,
            namePrefix: currentScope.namePrefix ? `${currentScope.namePrefix}_${resName}` : resName,
            shallow: currentScope.shallow,
            resourceName: resName,
            singularName: resName,
          });
        }
        i++;
        continue;
      }

      // 8. resources :articles (Plural Resourceful Routing)
      const resourcesMatch = line.match(/resources\s+:(\w+)(?:\s*,\s*(.*))?/);
      if (resourcesMatch) {
        const resName = resourcesMatch[1];
        const resOptions = resourcesMatch[2] || '';
        const isBlock = line.endsWith('do');

        const isShallow = resOptions.includes('shallow: true') || currentScope.shallow;

        const resRoutes = generateResourceRoutes(resName, resOptions, currentScope);
        routes.push(...resRoutes);

        // Handle inline concerns: :commentable option
        const concernsOptMatch = resOptions.match(/concerns:\s*:(\w+)/);
        if (concernsOptMatch && concerns[concernsOptMatch[1]]) {
          const singularName = toSingular(resName);
          const paramName = `${singularName}_id`;
          const nestedScope = {
            type: 'resource',
            resourceName: resName,
            singularName,
            paramName,
            pathPrefix: combinePaths(currentScope.pathPrefix, `/${resName}/:${paramName}`),
            modulePrefix: currentScope.modulePrefix,
            namePrefix: currentScope.namePrefix ? `${currentScope.namePrefix}_${singularName}` : singularName,
            shallow: isShallow,
          };
          const cRoutes = parseConcernBlock(concerns[concernsOptMatch[1]], nestedScope, concerns);
          routes.push(...cRoutes);
        }

        if (isBlock) {
          const singularName = toSingular(resName);
          const paramName = `${singularName}_id`;

          stack.push({
            type: 'resource',
            resourceName: resName,
            singularName,
            paramName,
            pathPrefix: combinePaths(currentScope.pathPrefix, `/${resName}/:${paramName}`),
            modulePrefix: currentScope.modulePrefix,
            namePrefix: currentScope.namePrefix ? `${currentScope.namePrefix}_${singularName}` : singularName,
            shallow: isShallow,
          });
        }
        i++;
        continue;
      }

      // 9. member & collection inside resources block
      if (line === 'member do' || line === 'collection do') {
        const blockType = line.startsWith('member') ? 'member' : 'collection';
        stack.push({
          type: blockType,
          pathPrefix: currentScope.pathPrefix,
          modulePrefix: currentScope.modulePrefix,
          namePrefix: currentScope.namePrefix,
          shallow: currentScope.shallow,
          parentType: currentScope.type,
          resourceName: currentScope.resourceName,
          singularName: currentScope.singularName,
        });
        i++;
        continue;
      }

      // 10. Member or collection inline: post :preview, on: :member
      const inlineMemberMatch = line.match(/^(get|post|patch|put|delete)\s+:(\w+)(?:,\s*on:\s*:(member|collection))?/);
      if (inlineMemberMatch) {
        const verb = inlineMemberMatch[1].toUpperCase();
        const actionName = inlineMemberMatch[2];
        const onType = inlineMemberMatch[3] || currentScope.type;

        let routePath = '';
        let helper = '';
        let ctrlAction = '';
        const resName = currentScope.resourceName || 'items';
        const singName = currentScope.singularName || toSingular(resName);

        if (onType === 'member' || currentScope.type === 'member') {
          // For member actions: path is /<resource>/:id/<action>
          const memberBasePath = currentScope.pathPrefix.replace(/\/:[\w_]+$/, '');
          routePath = `${memberBasePath}/:id/${actionName}`;
          ctrlAction = `${resName}#${actionName}`;
          // Member helper: <action>_<singular_resource>  e.g. publish_article
          helper = `${actionName}_${singName}`;
          // If there's a module prefix in namePrefix (e.g. admin_article), use it
          if (currentScope.namePrefix) {
            const base = currentScope.namePrefix.replace(/_$/, '');
            helper = `${actionName}_${base}`;
          }
        } else {
          // collection: path is /<resource>/<action>
          const collectionBasePath = currentScope.pathPrefix.replace(/\/:[\w_]+$/, '');
          routePath = `${collectionBasePath}/${actionName}`;
          ctrlAction = `${resName}#${actionName}`;
          // Collection helper: <action>_<plural_resource>  e.g. search_articles
          helper = `${actionName}_${resName}`;
          // If there's a scope prefix in namePrefix, combine it
          if (currentScope.namePrefix) {
            // namePrefix for resource scope is singular (e.g. 'article'), so use resName for plural
            // But if namePrefix contains a module/namespace prefix, extract it
            const base = currentScope.namePrefix.replace(new RegExp(`_?${singName}$`), '');
            helper = base ? `${actionName}_${base}_${resName}` : `${actionName}_${resName}`;
          }
        }

        const resolvedCtrl = resolveControllerAction(ctrlAction, currentScope.modulePrefix);
        routes.push({
          verb,
          path: formatPath(routePath),
          controllerAction: resolvedCtrl,
          helperName: helper
        });
        i++;
        continue;
      }

      i++;
    }
  } catch (err) {
    errors.push(`Erro de sintaxe no roteador: ${err.message}`);
  }

  return { routes, errors };
}

/**
 * Parse concern block lines in the context of a given scope.
 * Wraps lines in a routes.draw block so the main parser can handle them.
 */
function parseConcernBlock(concernLines, scope, concerns) {
  // Build synthetic code with scope context
  const wrappedCode = `Rails.application.routes.draw do\n${concernLines.join('\n')}\nend`;
  
  // We need to parse with scope context. Create a fake scope-prefixed version:
  // The concern lines will be parsed with their routes but we need to apply current scope
  const result = parseRailsRoutes(wrappedCode);
  
  // Apply the current scope's prefixes to the parsed routes
  return result.routes.map(r => ({
    ...r,
    path: formatPath(combinePaths(scope.pathPrefix, r.path)),
    controllerAction: scope.modulePrefix && !r.controllerAction.startsWith(scope.modulePrefix)
      ? resolveControllerAction(r.controllerAction, scope.modulePrefix)
      : r.controllerAction,
    helperName: scope.namePrefix && r.helperName
      ? formatHelper(scope.namePrefix, r.helperName)
      : r.helperName,
  }));
}

function generateResourceRoutes(resName, resOptions, scope) {
  const routes = [];
  const singular = toSingular(resName);
  const ctrl = resolveControllerAction(resName, scope.modulePrefix);

  const onlyMatch = resOptions.match(/only:\s*\[?([^\]]+)\]?/);
  const exceptMatch = resOptions.match(/except:\s*\[?([^\]]+)\]?/);
  // Concerns in resource options: concerns: :commentable
  const concernsOptMatch = resOptions.match(/concerns:\s*:(\w+)/);

  let allowedActions = ['index', 'create', 'new', 'edit', 'show', 'update', 'destroy'];

  if (onlyMatch) {
    allowedActions = onlyMatch[1].split(',').map(s => s.trim().replace(/^:/, ''));
  } else if (exceptMatch) {
    const exceptActions = exceptMatch[1].split(',').map(s => s.trim().replace(/^:/, ''));
    allowedActions = allowedActions.filter(a => !exceptActions.includes(a));
  }

  const isShallow = resOptions.includes('shallow: true') || scope.shallow;

  // Base path prefix from scope
  const basePath = scope.pathPrefix || '';
  const pluralHelper = formatHelper(scope.namePrefix, resName);
  const singularHelper = formatHelper(scope.namePrefix, singular);

  // Standard 7 RESTful actions:
  // 1. GET /resources -> index
  if (allowedActions.includes('index')) {
    routes.push({
      verb: 'GET',
      path: formatPath(`${basePath}/${resName}`),
      controllerAction: `${ctrl}#index`,
      helperName: `${pluralHelper}_path`
    });
  }

  // 2. POST /resources -> create
  if (allowedActions.includes('create')) {
    routes.push({
      verb: 'POST',
      path: formatPath(`${basePath}/${resName}`),
      controllerAction: `${ctrl}#create`,
      helperName: `${pluralHelper}_path`
    });
  }

  // 3. GET /resources/new -> new
  if (allowedActions.includes('new')) {
    routes.push({
      verb: 'GET',
      path: formatPath(`${basePath}/${resName}/new`),
      controllerAction: `${ctrl}#new`,
      helperName: `new_${singularHelper}_path`
    });
  }

  // For member actions (show, edit, update, destroy), shallow nesting removes parent prefixes
  const memberBasePath = isShallow && scope.type === 'resource'
    ? `/${resName}`
    : `${basePath}/${resName}`;
  const memberHelper = isShallow && scope.type === 'resource'
    ? singular
    : singularHelper;

  // 4. GET /resources/:id/edit -> edit
  if (allowedActions.includes('edit')) {
    routes.push({
      verb: 'GET',
      path: formatPath(`${memberBasePath}/:id/edit`),
      controllerAction: `${ctrl}#edit`,
      helperName: `edit_${memberHelper}_path`
    });
  }

  // 5. GET /resources/:id -> show
  if (allowedActions.includes('show')) {
    routes.push({
      verb: 'GET',
      path: formatPath(`${memberBasePath}/:id`),
      controllerAction: `${ctrl}#show`,
      helperName: `${memberHelper}_path`
    });
  }

  // 6. PATCH/PUT /resources/:id -> update
  if (allowedActions.includes('update')) {
    routes.push({
      verb: 'PATCH',
      path: formatPath(`${memberBasePath}/:id`),
      controllerAction: `${ctrl}#update`,
      helperName: `${memberHelper}_path`
    });
    routes.push({
      verb: 'PUT',
      path: formatPath(`${memberBasePath}/:id`),
      controllerAction: `${ctrl}#update`,
      helperName: `${memberHelper}_path`
    });
  }

  // 7. DELETE /resources/:id -> destroy
  if (allowedActions.includes('destroy')) {
    routes.push({
      verb: 'DELETE',
      path: formatPath(`${memberBasePath}/:id`),
      controllerAction: `${ctrl}#destroy`,
      helperName: `${memberHelper}_path`
    });
  }

  return routes;
}

function generateSingularResourceRoutes(resName, resOptions, scope) {
  const routes = [];
  const ctrl = resolveControllerAction(resName.concat('s'), scope.modulePrefix);
  const basePath = scope.pathPrefix || '';
  const helper = formatHelper(scope.namePrefix, resName);

  // Singular resources have show, new, create, edit, update, destroy (no index, no :id in URL)
  routes.push({ verb: 'POST', path: formatPath(`${basePath}/${resName}`), controllerAction: `${ctrl}#create`, helperName: `${helper}_path` });
  routes.push({ verb: 'GET', path: formatPath(`${basePath}/${resName}/new`), controllerAction: `${ctrl}#new`, helperName: `new_${helper}_path` });
  routes.push({ verb: 'GET', path: formatPath(`${basePath}/${resName}/edit`), controllerAction: `${ctrl}#edit`, helperName: `edit_${helper}_path` });
  routes.push({ verb: 'GET', path: formatPath(`${basePath}/${resName}`), controllerAction: `${ctrl}#show`, helperName: `${helper}_path` });
  routes.push({ verb: 'PATCH', path: formatPath(`${basePath}/${resName}`), controllerAction: `${ctrl}#update`, helperName: `${helper}_path` });
  routes.push({ verb: 'PUT', path: formatPath(`${basePath}/${resName}`), controllerAction: `${ctrl}#update`, helperName: `${helper}_path` });
  routes.push({ verb: 'DELETE', path: formatPath(`${basePath}/${resName}`), controllerAction: `${ctrl}#destroy`, helperName: `${helper}_path` });

  return routes;
}

function combinePaths(p1, p2) {
  const s1 = p1 ? p1.replace(/\/$/, '') : '';
  const s2 = p2 ? (p2.startsWith('/') ? p2 : `/${p2}`) : '';
  return s1 + s2;
}

function formatPath(path) {
  if (!path) return '/';
  let formatted = path.replace(/\/+/g, '/');
  if (formatted.length > 1 && formatted.endsWith('/')) {
    formatted = formatted.slice(0, -1);
  }
  return formatted;
}

function resolveControllerAction(target, modulePrefix) {
  if (!target) return '';
  if (modulePrefix) {
    return `${modulePrefix}/${target}`;
  }
  return target;
}

function formatHelper(prefix, name) {
  if (!name) return '';
  const cleanName = name.replace(/_path$/, '');
  if (!prefix) return cleanName;
  return `${prefix}_${cleanName}`;
}

function parseConstraints(str) {
  if (!str) return null;
  const obj = {};
  const pairs = str.split(',');
  pairs.forEach(p => {
    const [k, v] = p.split(':').map(s => s.trim());
    if (k && v) obj[k] = v;
  });
  return obj;
}

/**
 * Converts a plural resource name to singular.
 * Simple heuristic covering common Rails pluralization.
 */
function toSingular(word) {
  if (!word) return word;
  if (word.endsWith('ies')) return word.slice(0, -3) + 'y';
  if (word.endsWith('ses') || word.endsWith('xes') || word.endsWith('zes')) return word.slice(0, -2);
  if (word.endsWith('s') && !word.endsWith('ss')) return word.slice(0, -1);
  return word;
}

/**
 * Runs test requirements against user routes
 */
export function evaluateExercise(code, testRequirements) {
  const { routes, errors } = parseRailsRoutes(code);

  if (errors.length > 0) {
    return {
      passed: false,
      message: errors[0],
      routes,
      details: []
    };
  }

  // If no routes parsed and code still has "I AM NOT DONE", return neutral state
  if (routes.length === 0 && code.includes('I AM NOT DONE')) {
    return {
      passed: false,
      notStarted: true,
      message: 'Remova o comentário "I AM NOT DONE" e escreva suas rotas!',
      routes: [],
      testResults: testRequirements.map(req => ({
        passed: false,
        description: req.description,
        hint: 'Escreva o código de rotas para este exercício.'
      }))
    };
  }

  const testResults = [];
  let allPassed = true;

  for (const req of testRequirements) {
    const match = routes.find(r => {
      // Compare verb
      const verbMatches = r.verb === req.verb;
      // Compare path
      const pathMatches = normalizePath(r.path) === normalizePath(req.path);
      // Compare controller#action
      const ctrlMatches = r.controllerAction === req.controllerAction;

      let helperMatches = true;
      if (req.helperName) {
        const rh = r.helperName || '';
        const reqh = req.helperName || '';
        helperMatches =
          rh === reqh ||
          rh === `${reqh}_path` ||
          `${rh}_path` === reqh ||
          rh.replace(/_path$/, '') === reqh.replace(/_path$/, '');
      }

      return verbMatches && pathMatches && ctrlMatches && helperMatches;
    });

    if (match) {
      testResults.push({
        passed: true,
        description: req.description || `Mapeamento ${req.verb} ${req.path} -> ${req.controllerAction}`
      });
    } else {
      allPassed = false;

      // Detailed error breakdown
      const pathFound = routes.filter(r => normalizePath(r.path) === normalizePath(req.path));
      let hint = '';
      if (pathFound.length > 0) {
        const found = pathFound[0];
        if (found.verb !== req.verb) {
          hint = `Caminho '${req.path}' encontrado, mas com verbo '${found.verb}' em vez de '${req.verb}'.`;
        } else if (found.controllerAction !== req.controllerAction) {
          hint = `Caminho '${req.path}' encontrado, mas aponta para '${found.controllerAction}' em vez de '${req.controllerAction}'.`;
        } else {
          hint = `Caminho '${req.path}' mapeado, mas o helper de rota está incorreto. Esperado: '${req.helperName}'.`;
        }
      } else {
        hint = `Nenhuma rota encontrada para ${req.verb} '${req.path}'. Verifique a sintaxe DSL.`;
      }

      testResults.push({
        passed: false,
        description: req.description || `Mapeamento ${req.verb} ${req.path} -> ${req.controllerAction}`,
        hint
      });
    }
  }

  return {
    passed: allPassed,
    routes,
    testResults,
    message: allPassed
      ? '🎉 Parabéns! Todos os testes de rotas passaram com sucesso!'
      : '❌ Algumas especificações de rotas falharam. Verifique os detalhes abaixo.'
  };
}

function normalizePath(p) {
  if (!p) return '/';
  let norm = p.trim().replace(/\/+/g, '/');
  if (norm.length > 1 && norm.endsWith('/')) norm = norm.slice(0, -1);
  return norm;
}
