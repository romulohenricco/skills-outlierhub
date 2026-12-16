# Templates — Face Forge Squad

Templates visuais extraídos de referências reais. Cada template é um **Style Guide completo** — documenta o DNA visual de um estilo para que qualquer output (capa, thumbnail, portrait, story) seja gerado com consistência máxima.

## Referência Principal

Os templates descrevem estilos de capa cinematográfica em palavras, cores e parâmetros. Nenhum arquivo de
design acompanha o repositório: troque `SEU_FILE_ID` pelo seu próprio arquivo Figma quando quiser extrair o DNA visual dele.

---

## Templates Disponíveis

| Template | Arquivo | Baseado em | Melhor para |
|----------|---------|-----------|-------------|
| **Cinematográfica Colagem Premium** | `cinematica-colagem-premium.md` | Capa principal e primeiro módulo de um curso | Capas de curso, lançamento, hero cover |
| **Portrait Split Teal-Gold** | `portrait-split-teal-gold.md` | Capas de módulo com retrato | Módulos individuais, portraits autoridade |
| **Módulo Épico Fire** | `modulo-epico-fire.md` | Capas de módulo em clima de ação | Séries épicas, silhuetas dramáticas |

---

## Como Usar um Template

```
1. Escolher o template pelo tipo de output desejado
2. Fornecer foto do sujeito (ou descrever para silhueta)
3. @style-extractor (Iris) faz extração do Figma referenciado no template
4. @prompt-artist (Muse) gera o prompt combinando template + DNA extraído
5. Adaptar o formato conforme seção "Adaptação por Formato" do template
6. @forge-lead (Vulcan) executa no ComfyUI
```

## Estrutura de Cada Template

Todos os templates seguem o mesmo schema:

- **Essência Visual** — o que o estilo comunica emocionalmente
- **Style DNA** — paleta exata, composição, iluminação, tipografia, textura
- **Expressão do Sujeito** — pose, olhar, roupa, gesto
- **Adaptação por Formato** — 16:9, 1:1, 9:16, 4:5
- **Prompt Base** — pronto para usar no ComfyUI
- **Workflow de Uso** — qual agente usa o quê
- **Anti-patterns** — o que nunca fazer
- **Checklist de Qualidade** — validação antes de entregar

---

## Adicionando Novos Templates

Para adicionar um template de uma nova referência Figma:

1. Criar arquivo `{nome-do-estilo}.md` nesta pasta
2. Seguir o schema dos templates existentes
3. Incluir o link Figma no campo `Referência Figma`
4. Registrar em `config.yaml` na seção `templates:`
5. Atualizar este README
