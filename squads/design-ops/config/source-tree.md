# Design Ops - Árvore do squad

## Estrutura

```text
squads/design-ops/
├── README.md
├── config.yaml
├── squad-io.yaml
├── agents/
│   └── design-chief.md
├── checklists/
├── config/
├── data/
├── fixtures/
├── protocols/
├── rules/
├── scripts/
│   ├── design-system/
│   └── extract-from-url/
├── tasks/
├── templates/
└── workflows/
```

## Responsabilidade

O squad tem um agente, o `design-chief` (`agents/design-chief.md`). Ele faz a triagem, escolhe a tarefa ou o workflow e
executa as etapas, carregando só os arquivos que a rota pede.

## Domínios das tarefas

| Domínio | Prefixo ou arquivos |
|---|---|
| Núcleo do design system | `ds-*`, `dops-*` |
| Acessibilidade | `a11y-audit`, `aria-audit`, `contrast-matrix`, `focus-order-audit` |
| Atomic Design | `atomic-refactor-*` |
| Fundamentos a partir do Figma | `f1-*`, `f2-*`, `f3-*` |
| Storybook | `sb-*` |
| Operação de design | `designops-*`, `design-process-optimization`, `design-team-scaling`, `design-tooling-audit` |
| Orquestração | `design-triage`, `design-review-orchestration` |

## Fora do escopo

- Marca, logo e posicionamento: `squads/brand`
- Foto: `squads/photo-lab` e `squads/face-forge`
- Vídeo: `squads/video-loops`
