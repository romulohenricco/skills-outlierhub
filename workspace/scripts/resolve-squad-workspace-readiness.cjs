#!/usr/bin/env node

/**
 * Verificador de contexto de workspace.
 *
 * Vários squads pedem esta checagem antes de uma entrega final: ela diz se os
 * arquivos de contexto da empresa (e do produto) já existem no repositório.
 * Só lê; não cria nem altera arquivo.
 *
 * Uso:
 *   node workspace/scripts/resolve-squad-workspace-readiness.cjs --squad=copy --business=sua-empresa --product=seu-produto
 *   node workspace/scripts/resolve-squad-workspace-readiness.cjs --squad=brand --business=sua-empresa --context-type=brand
 *
 * Saída: 0 = ready ou not_applicable; 1 = blocked ou erro de uso.
 */

const fs = require('fs');
const path = require('path');
let yaml;
try {
  yaml = require('js-yaml');
} catch {
  console.error('Falta o pacote js-yaml. Rode npm install na raiz do repositório e tente de novo.');
  process.exit(1);
}

const ROOT = path.resolve(__dirname, '..', '..');
const OWNER = 'coo-orchestrator';
const SLUG = /^[a-z0-9][a-z0-9_-]*$/i;

// Cada requisito aceita os dois formatos de pasta em uso no workspace.
const BUSINESS_REQUIREMENTS = [
  { id: 'icp', paths: ['L1-strategy/icp.yaml', 'company/icp.yaml'] },
  { id: 'brand', paths: ['L2-tactical/brand/brandbook.yaml', 'company/brand.yaml', 'brand/brandbook.yaml'] },
];
const PRODUCT_ROOTS = ['L3-product', 'products'];

function exists(relative) {
  return fs.existsSync(path.join(ROOT, relative));
}

function readYaml(relative) {
  if (!exists(relative)) return null;
  return yaml.load(fs.readFileSync(path.join(ROOT, relative), 'utf8')) || {};
}

function firstExisting(candidates) {
  return candidates.find((candidate) => exists(candidate)) || null;
}

function loadSquadIntegration(squad) {
  for (const file of [`squads/${squad}/config.yaml`, `squads/${squad}/squad.yaml`]) {
    const data = readYaml(file);
    if (data && data.workspace_integration) {
      return { path: file, data: data.workspace_integration };
    }
  }
  return { path: null, data: null };
}

function listYaml(relative) {
  const absolute = path.join(ROOT, relative);
  if (!fs.existsSync(absolute)) return [];
  return fs.readdirSync(absolute)
    .filter((name) => /\.ya?ml$/.test(name))
    .sort()
    .map((name) => `${relative}/${name}`);
}

function assertSlug(label, value) {
  if (value && !SLUG.test(value)) {
    throw new Error(`${label} inválido: use só letras, números, "-" e "_"`);
  }
}

function resolveSquadWorkspaceReadiness(params = {}) {
  const { squad, business = null, product = null, app = null, contextType = null } = params;
  if (!squad) throw new Error('Informe --squad=<nome>');
  assertSlug('--squad', squad);
  assertSlug('--business', business);
  assertSlug('--product', product);

  const type = contextType || (product ? 'product' : 'business');
  const integration = loadSquadIntegration(squad);
  const loaded = [];
  const missing = [];

  const base = {
    owner: OWNER,
    squad_slug: squad,
    context_type: type,
    integration_mode: integration.data ? integration.data.level || 'none' : 'none',
    integration_declared: Boolean(integration.data),
    integration_config_path: integration.path,
    business_slug: business,
    product_slug: product,
    app_id: app,
    delegated_resolver: null,
    allowed_write_paths: (integration.data && integration.data.write_paths) || [],
  };

  const finish = (status, reason, payload = {}) => ({
    ...base,
    status,
    reason,
    canonical_config_paths: loaded.map((item) => item.path),
    required_sources_loaded: loaded,
    missing_required_sources: missing,
    readiness_payload: payload,
  });

  // O design system é conferido pelo próprio squad de design; aqui basta haver empresa ou app.
  if (type === 'design_system' && app && !business) {
    return finish('ready', 'App informado; a configuração do design system é conferida pelo squad de design.');
  }

  if (!business) {
    missing.push({ id: 'business', path: 'workspace/businesses/<empresa>', required: true });
    return finish('blocked', 'Informe --business=<empresa>.');
  }

  const businessRoot = `workspace/businesses/${business}`;
  if (!exists(businessRoot)) {
    missing.push({ id: 'business', path: businessRoot, required: true });
    return finish('blocked', `Pasta ${businessRoot} não existe.`);
  }
  loaded.push({ id: 'business', path: businessRoot, required: true });

  if (type === 'design_system' || type === 'brand') {
    return finish('ready', 'Pasta da empresa encontrada.', { business_root: businessRoot });
  }

  for (const requirement of BUSINESS_REQUIREMENTS) {
    const candidates = requirement.paths.map((item) => `${businessRoot}/${item}`);
    const found = firstExisting(candidates);
    if (found) loaded.push({ id: requirement.id, path: found, required: true });
    else missing.push({ id: requirement.id, path: candidates[0], required: true });
  }

  let productRoot = null;
  if (type === 'product') {
    if (!product) {
      missing.push({ id: 'product', path: `${businessRoot}/L3-product/<produto>`, required: true });
      return finish('blocked', 'Informe --product=<produto>.', { business_root: businessRoot });
    }
    const roots = PRODUCT_ROOTS.map((item) => `${businessRoot}/${item}/${product}`);
    productRoot = firstExisting(roots);
    const offerbook = `${productRoot || roots[0]}/offerbook.yaml`;
    if (exists(offerbook)) loaded.push({ id: 'offerbook', path: offerbook, required: true });
    else missing.push({ id: 'offerbook', path: offerbook, required: true });
  }

  const payload = {
    business_root: businessRoot,
    product_root: productRoot,
    narrative_files: {
      company: listYaml(`${businessRoot}/company/narrative`),
      product: productRoot ? listYaml(`${productRoot}/narrative`) : [],
    },
  };

  if (missing.length > 0) {
    const names = missing.map((item) => item.path).join(', ');
    return finish('blocked', `Faltam arquivos de contexto: ${names}.`, payload);
  }
  return finish('ready', 'Contexto encontrado.', payload);
}

function parseArgs(argv) {
  const keys = { squad: 'squad', business: 'business', bu: 'business', product: 'product', app: 'app', 'context-type': 'contextType', format: 'format' };
  const args = { format: 'json' };
  for (const raw of argv) {
    const match = /^--([a-z-]+)=(.*)$/.exec(raw);
    if (match && keys[match[1]]) args[keys[match[1]]] = match[2].trim() || null;
  }
  return args;
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  let result;
  try {
    result = resolveSquadWorkspaceReadiness(args);
  } catch (error) {
    process.stderr.write(`ERRO: ${error.message}\n`);
    process.exit(1);
  }
  const output = args.format === 'yaml'
    ? yaml.dump(result, { lineWidth: 120, noRefs: true, sortKeys: false })
    : `${JSON.stringify(result, null, 2)}\n`;
  process.stdout.write(output);
  process.exitCode = result.status === 'blocked' ? 1 : 0;
}

if (require.main === module) main();

module.exports = { resolveSquadWorkspaceReadiness };
