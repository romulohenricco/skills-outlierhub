# Campaign Monitor

**ID:** `campaign-monitor`
**Categoria:** automation
**Versão:** 2.0.0
**Comando:** `*monitor-campaigns`

Avalia as métricas das campanhas contra um conjunto de regras e entrega uma lista de recomendações por urgência. Não altera campanha: quem aplica é a pessoa, ou o agente depois da aprovação dela.

As regras são sínteses próprias, inspiradas nos métodos de profissionais de tráfego. Os nomes em `rules/decision-rules.yaml` indicam a inspiração, não autoria nem endosso.

---

## Fluxo

1. **Coletar.** Ler as métricas pelo MCP de anúncios conectado ou por um relatório exportado.
2. **Montar a entrada.** Gravar um JSON no formato abaixo.
3. **Avaliar.** Rodar o script.
4. **Conferir.** Ver os itens de "confirmar antes": um retrato único não prova que a métrica está estável há três dias.
5. **Decidir.** Apresentar as recomendações e aplicar só o que for aprovado.
6. **Registrar.** Guardar o que foi aplicado, o valor anterior e quem aprovou, com `templates/decision-report.md`.

```bash
node scripts/campaign-monitor-loop.js check --metrics metricas.json
node scripts/campaign-monitor-loop.js rules
```

O script usa o pacote `js-yaml`, já presente nas dependências da raiz do repositório.

---

## Entrada

```json
{
  "items": [
    {
      "id": "120200000000000001",
      "type": "adset",
      "name": "Público amplo, vídeo A",
      "metrics": { "roas": 2.8, "cpa": 61, "ctr": 0.4, "impressions": 5000, "frequency": 1.8, "spend": 175 },
      "references": { "target": 30, "baseline": 30, "benchmark": 1.5, "daily_budget": 200 },
      "previous": { "ctr": 0.9 }
    }
  ]
}
```

| Campo | Conteúdo |
|---|---|
| `metrics` | Valores do período analisado |
| `references` | Comparativos usados pelas regras: `target` (meta de CPA), `baseline` (CPM normal), `benchmark`, `daily_budget`, `adset_avg`, `historical_avg` |
| `previous` | Valores do período anterior, para regras de queda |

Faltou um dado, a regra não é avaliada e aparece em `regras_sem_dado`.

---

## Regras de segurança

- Aumentar, mover ou redistribuir orçamento sempre pede aprovação.
- Pausar um anúncio ou conjunto pode ser aplicado sem nova pergunta só quando a pessoa já autorizou esse tipo de pausa no trabalho em curso.
- Depois de mexer em um conjunto, esperar 48 horas antes de aumentar o orçamento dele outra vez, e subir no máximo 20% por vez.
- Durante a fase de aprendizado, não mexer sem motivo grave.
- Não há reversão automática. Para desfazer, use o valor anterior registrado no passo 6.

---

## Encaminhamento

| Situação | Skill ou agente |
|---|---|
| CPA ou ROAS fora do esperado | `metric-diagnosis`, com @performance-analyst |
| CTR ou hook rate baixos | `creative-fatigue-detector` e `hook-generator`, com @creative-analyst |
| Conversões zeradas com cliques | `tracking-audit`, com @pixel-specialist |
| Campanha pronta para escalar | `scale-readiness-check` e `budget-allocation`, com aprovação |

---

## Acompanhamento periódico

O script faz uma avaliação por chamada. Para repetir, use o agendador da sua ferramenta e respeite o limite de chamadas da plataforma. A cada rodada, o resultado continua sendo uma recomendação.

## Arquivos

| Arquivo | Conteúdo |
|---|---|
| `rules/decision-rules.yaml` | Regras, urgência e ação sugerida |
| `scripts/campaign-monitor-loop.js` | Avaliador |
| `templates/decision-report.md` | Registro das decisões |
