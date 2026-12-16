# Protocolo de governança AI-first

Regras comuns citadas pelos agentes de vários squads deste repositório. O objetivo é ter respostas
confiáveis e conferíveis, sem bloquear trabalho à toa.

## Regras

1. **Hierarquia das fontes**
   - `squads/{squad}/config.yaml` e `squads/{squad}/squad.yaml` definem a estrutura.
   - `squads/{squad}/agents/`, `tasks/` e `workflows/` definem a operação.
   - `squads/{squad}/data/` é referência para frameworks e checklists.
   - Pesquisa em `docs/research/` apoia, mas não decide sozinha.

2. **Evidência**
   - Toda recomendação importante traz o caminho da fonte, o estado (`implemented`, `partial` ou `concept`)
     e o que ficou em aberto.

3. **Contradição**
   - Não declarar algo concluído quando uma dependência está `partial` ou `concept`.
   - Se dois arquivos se contradizem, vale a hierarquia acima, e o conflito é registrado.

4. **Da pesquisa à execução**
   - Antes de criar ou migrar, mapear `existe -> falta -> decisão`.
   - Com pouca confiança, marcar como `assumption`.

5. **Nada por nome**
   - Não deduzir o escopo de um squad só pelo nome, apelido ou sigla. Ler os arquivos dele.
   - Sem fonte, ou com fontes em conflito, parar e perguntar.

## O que pode bloquear em CI

Só o que é determinístico: sintaxe YAML e JSON, referência quebrada, segredo e arquivo obrigatório ausente.
Estratégia, estilo de escrita, roteamento e gosto de arquitetura são conferidos nos checklists, não no CI.

## Bloco de saída

```yaml
governance_check:
  protocol: docs/catalogo/protocolos/ai-first-governance.md
  canonical_sources_checked:
    - path: ""
      status: "implemented|partial|concept"
  evidence:
    - claim: ""
      source: ""
  contradictions_found: []
  unresolved_items: []
```
