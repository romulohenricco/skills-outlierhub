# Task: Manage Styles

> **Agente:** prompt-artist (Muse)
> **Tipo:** CRUD

## Objetivo

Gerenciar presets de estilo visual (listar, criar, editar, deletar) na biblioteca `style-presets.yaml`.

## Commands

### Listar estilos
```
*manage-styles list
*manage-styles list --format portrait
*manage-styles list --format netflix
*manage-styles list --format thumbnail
```

### Criar novo estilo
```
*manage-styles create --format {format} --name {name}
```
Elicita: nome, descrição, prompt, negative, parâmetros.

### Editar estilo
```
*manage-styles edit {style_name}
```

### Deletar estilo
```
*manage-styles delete {style_name}
```

## Style Preset Structure

```yaml
{style_name}:
  name: "Nome Display"
  description: "Descrição breve do estilo"
  prompt: "prompt template com {subject} placeholder"
  negative: "negative prompt"
  params:
    resolution: "WxH"
    aspect: "ratio"
    steps: N
    cfg: N.N
```

## Referência

Estilos existentes em: `data/style-presets.yaml`
