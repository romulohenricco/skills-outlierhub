# Quality Gates — Dashboard Design Pipeline

> Cada fase termina com um gate — uma pergunta binaria que so avanca quando respondida com SIM.
> Pular um gate e garantir retrabalho caro na fase seguinte.

---

## GATE 01 // Post Repository Audit

**Pergunta:** Temos dados suficientes para montar pelo menos 5 metricas de valor de negocio?

**Validadores:** @gate-keeper + @domain-translator

- [ ] Data Inventory existe com itens classificados
- [ ] Pelo menos 5 itens marcados como "significado de negocio"
- [ ] Cada item tem frequencia de atualizacao definida
- [ ] Lista de gaps (dados ausentes) documentada
- [ ] @output-visionary produziu pelo menos 5 linhas na Abstraction Table
- [ ] User Persona inicial criada

**Resultado:** ___PASS / FAIL___

---

## GATE 02 // Post Market Research

**Pergunta:** Sabemos exatamente o que o usuario precisa decidir ao olhar essa dashboard?

**Validadores:** @gate-keeper + @jtbd-decoder

- [ ] Jobs-to-be-done Canvas completo
- [ ] 3+ decisoes especificas documentadas
- [ ] Competitive Analysis cobre 5+ dashboards de referencia
- [ ] User Persona validada com dados reais do ICP
- [ ] Visual Mood Board existe com direcao aprovada
- [ ] Stack recomendado documentado

**Resultado:** ___PASS / FAIL___

---

## GATE 03 // Post Metric Design

**Pergunta:** Cada numero exibido tem nome claro, formula validada e threshold de acao definido?

**Validadores:** @gate-keeper + @kpi-architect

- [ ] KPI Dictionary completo (nome, formula, range, cor para CADA metrica)
- [ ] Hierarquia definida: 1 North Star + 3-5 Supporting + N Diagnostic
- [ ] Thresholds definidos com logica de negocio (green/amber/red)
- [ ] Score models documentados com mapeamento de dados fonte
- [ ] Glossario para o usuario final existe
- [ ] Chart types validados pelo @chart-selector

**Resultado:** ___PASS / FAIL___

---

## GATE 04 // Post Design & Prototyping

**Pergunta:** 5 usuarios responderam 3 perguntas de negocio em menos de 30 segundos cada?

**Validadores:** @gate-keeper + @usability-tester

- [ ] 5 testes de usabilidade realizados
- [ ] Cada usuario respondeu 3 perguntas de negocio
- [ ] Tempo medio de resposta < 30 segundos por pergunta
- [ ] Iteracao pos-teste realizada
- [ ] Design spec completa para handoff ao dev
- [ ] Auditoria de acessibilidade aprovada pelo @accessibility-auditor

**Resultado:** ___PASS / FAIL___

---

## GATE 05 // Post Development

**Pergunta:** Dashboard carrega em menos de 2s, todos os dados estao corretos, nenhum numero quebra?

**Validadores:** @gate-keeper + @performance-tester

- [ ] Page load < 2 segundos (medido com Lighthouse)
- [ ] Todos os data points verificados contra a fonte
- [ ] Zero numeros quebrados (NaN, null, undefined)
- [ ] Teste de 1000+ usuarios simultaneos aprovado
- [ ] Dark mode funcional em todos os componentes
- [ ] Light mode funcional em todos os componentes
- [ ] Export (PDF/PNG/CSV) gerando corretamente

**Resultado:** ___PASS / FAIL___

---

## GATE 06 // Post Launch

**Pergunta:** Usuario ve valor em menos de 5 min no onboarding e sabe o que fazer com cada metrica?

**Validadores:** @gate-keeper + @growth-strategist

- [ ] Onboarding entrega valor em < 5 minutos
- [ ] Cada metrica critica tem um CTA (Ver detalhes / Corrigir agora / Notificar equipe)
- [ ] Gating free vs. paid configurado
- [ ] Analytics de uso ativo no proprio dashboard
- [ ] Sistema de alertas/notificacoes operacional
- [ ] Roadmap trimestral de evolucao de metricas criado

**Resultado:** ___PASS / FAIL___

---

## Regra Absoluta

Se um GATE falha, a fase seguinte NAO inicia. Sem excecoes.
O @gate-keeper documenta exatamente o que falta e quem deve resolver.
