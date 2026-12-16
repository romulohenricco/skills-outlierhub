#!/usr/bin/env node
/**
 * Campaign Monitor: avalia as métricas e recomenda.
 *
 * Lê as métricas de um arquivo JSON, aplica as regras de
 * ../rules/decision-rules.yaml e grava as recomendações para uma pessoa decidir.
 * Não se conecta a nenhuma plataforma e não altera campanha.
 *
 * Uso:
 *   node campaign-monitor-loop.js check --metrics metricas.json [--out arquivo.json]
 *   node campaign-monitor-loop.js rules
 *
 * O formato do arquivo de métricas está no SKILL.md, seção "Entrada".
 */

const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');

const REGRAS = path.join(__dirname, '..', 'rules', 'decision-rules.yaml');
const ORDEM = { critical: 0, high: 1, medium: 2, low: 3 };

// Condições de tempo que um retrato único das métricas não consegue provar.
const TEMPO = ['window', 'stability', 'duration', 'consistency', 'time', 'variance'];

function carregarRegras(arquivo = REGRAS) {
  const dados = yaml.load(fs.readFileSync(arquivo, 'utf8'));
  return Object.entries(dados)
    .filter(([grupo, lista]) => grupo.endsWith('_rules') && Array.isArray(lista))
    .flatMap(([, lista]) => lista);
}

/** Resolve "target * 2", "daily_budget / 8", "feed_ctr" ou um valor fixo. */
function resolver(valor, valores) {
  if (typeof valor !== 'string') return { valor };
  const m = valor.trim().match(/^([a-z_][a-z0-9_]*)(?:\s*([*/])\s*(\d+(?:\.\d+)?))?$/i);
  if (!m) return { falta: valor };
  const [, nome, operacao, numero] = m;
  if (!(nome in valores)) return operacao ? { falta: nome } : { valor, texto: true, falta: nome };
  const base = valores[nome];
  if (!operacao) return { valor: base };
  return { valor: operacao === '*' ? base * Number(numero) : base / Number(numero) };
}

function comparar(atual, operador, limite) {
  switch (operador) {
    case '>': return atual > limite;
    case '<': return atual < limite;
    case '>=': return atual >= limite;
    case '<=': return atual <= limite;
    case '==': return Array.isArray(limite) ? limite.includes(atual) : atual === limite;
    case '!=': return atual !== limite;
    default: return null;
  }
}

function avaliarCondicao(gatilho, valores, anteriores) {
  if (gatilho.condition) {
    const m = String(gatilho.condition).match(/^([a-z_]+)\s*\/\s*([a-z_]+)\s*([<>]=?)\s*([\d.]+)$/i);
    if (!m) return { falta: `conferência manual: ${gatilho.condition}` };
    const [, a, b, operador, limite] = m;
    if (!(a in valores) || !(b in valores)) return { falta: a in valores ? b : a };
    const atual = valores[a] / valores[b];
    return { ok: comparar(atual, operador, Number(limite)), atual, limite: Number(limite) };
  }

  const { metric, operator, value } = gatilho;
  if (!(metric in valores)) return { falta: metric };
  const atual = valores[metric];

  if (operator === 'dropped') {
    if (!(metric in anteriores)) return { falta: `${metric} do período anterior` };
    const queda = ((anteriores[metric] - atual) / anteriores[metric]) * 100;
    return { ok: queda >= value, atual: `queda de ${queda.toFixed(1)}%`, limite: value };
  }

  const alvo = resolver(value, valores);
  // Texto solto só vale como valor quando a métrica também é texto ("learning_limited").
  if (alvo.falta && !(alvo.texto && typeof atual === 'string')) return { falta: alvo.falta };
  const ok = comparar(atual, operator, alvo.valor);
  return ok === null ? { falta: `operador ${operator}` } : { ok, atual, limite: alvo.valor };
}

function avaliarRegra(regra, item) {
  const valores = { ...(item.references || {}), ...item.metrics };
  const anteriores = item.previous || {};
  const gatilho = regra.trigger;

  if (gatilho.min_data) {
    const m = String(gatilho.min_data).match(/^(\d+)\s+([a-z_]+)$/i);
    if (m && !(valores[m[2]] >= Number(m[1]))) return { estado: 'sem_dado', motivo: `mínimo de ${gatilho.min_data}` };
  }

  const partes = [gatilho, ...(gatilho.secondary ? [gatilho.secondary] : [])];
  const evidencias = [];
  const confirmar = [];
  for (const parte of partes) {
    const r = avaliarCondicao(parte, valores, anteriores);
    if (r.falta) return { estado: 'sem_dado', motivo: r.falta };
    if (!r.ok) return { estado: 'nao' };
    evidencias.push({ metrica: parte.metric, atual: r.atual, regra: `${parte.operator || ''} ${parte.value ?? parte.condition}`.trim(), limite: r.limite });
    for (const chave of TEMPO) if (parte[chave]) confirmar.push(`${parte.metric}: ${chave} ${parte[chave]}`);
  }
  return { estado: 'sim', evidencias, confirmar };
}

function recomendar(entrada, regras = carregarRegras()) {
  const recomendacoes = [];
  const semDado = {};
  for (const item of entrada.items || []) {
    for (const regra of regras) {
      const r = avaliarRegra(regra, item);
      if (r.estado === 'sem_dado') (semDado[item.id] ||= []).push(`${regra.id} (${r.motivo})`);
      if (r.estado !== 'sim') continue;
      recomendacoes.push({
        alvo: { id: item.id, nome: item.name, tipo: item.type },
        regra: regra.id,
        nome: regra.name,
        urgencia: regra.urgency,
        acao_sugerida: regra.action.type + (regra.action.amount ? ` ${regra.action.amount}` : ''),
        pede_aprovacao: regra.action.requires_approval !== false,
        motivo: regra.explanation,
        evidencias: r.evidencias,
        confirmar_antes: r.confirmar,
        proxima_skill: regra.action.chain_skill || null,
      });
    }
  }
  recomendacoes.sort((a, b) => (ORDEM[a.urgencia] ?? 9) - (ORDEM[b.urgencia] ?? 9));
  return { gerado_em: new Date().toISOString(), avaliados: (entrada.items || []).length, recomendacoes, regras_sem_dado: semDado };
}

module.exports = { carregarRegras, avaliarRegra, recomendar };

if (require.main === module) {
  const [comando, ...resto] = process.argv.slice(2);
  const opcao = (nome) => { const i = resto.indexOf(nome); return i >= 0 ? resto[i + 1] : undefined; };

  if (comando === 'rules') {
    for (const r of carregarRegras()) console.log(`${r.id}\t${r.urgency}\t${r.action.type}\t${r.name}`);
  } else if (comando === 'check' && opcao('--metrics')) {
    const entrada = JSON.parse(fs.readFileSync(opcao('--metrics'), 'utf8'));
    const saida = recomendar(entrada);
    const destino = opcao('--out') || path.join('outputs', 'campaign-monitor', `recomendacoes-${saida.gerado_em.slice(0, 16).replace(/[:T]/g, '-')}.json`);
    fs.mkdirSync(path.dirname(path.resolve(destino)), { recursive: true });
    fs.writeFileSync(destino, `${JSON.stringify(saida, null, 2)}\n`);
    for (const r of saida.recomendacoes) {
      console.log(`[${r.urgencia}] ${r.alvo.nome || r.alvo.id}: ${r.acao_sugerida} (${r.regra}). ${r.motivo}`);
      if (r.confirmar_antes.length) console.log(`    confirmar antes: ${r.confirmar_antes.join('; ')}`);
    }
    console.log(`${saida.avaliados} item(ns), ${saida.recomendacoes.length} recomendação(ões). Nada foi alterado. Detalhes: ${destino}`);
  } else {
    console.log('Uso:\n  node campaign-monitor-loop.js check --metrics metricas.json [--out arquivo.json]\n  node campaign-monitor-loop.js rules');
    process.exitCode = comando ? 1 : 0;
  }
}
