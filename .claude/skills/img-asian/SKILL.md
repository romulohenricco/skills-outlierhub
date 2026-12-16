---
name: img-asian
description: Geração de imagens em estilo asiático, anime, manga, ou cultural específico (chinês, japonês, coreano) usando Lumina-Next, Kolors ou Hunyuan-DiT no ComfyUI. Modelos chineses superiores a Flux/SDXL pra esses estilos. Use quando o usuário pedir anime, manga, estilo japonês, ilustração asiática, K-pop visual, cena cultural asiática, ou aesthetic oriental.
---

# 🎌 SKILL: Image Asian Style

> **Requisitos:** ComfyUI rodando em `http://127.0.0.1:8188`, a variável `COMFYUI_HOME` apontando para a pasta da
> instalação, os modelos citados já baixados e os seus próprios workflows em JSON. Este repositório não traz modelos nem
> workflows prontos. Tempos e uso de VRAM são referência de quem escreveu a receita, não medições desta publicação.
>
> **Licença do modelo:** cada modelo tem a sua; confira se permite uso comercial antes de publicar o resultado.

## Objetivo

Gerar imagens com **estética asiática autêntica** — anime/manga japonês, ilustração chinesa, K-style coreano, cenas culturais asiáticas. 3 modelos disponíveis cobrem variações de estilo.

## Quando usar

- Anime/manga character ou cena
- Ilustração estilo Studio Ghibli, Kyoto Animation, Madhouse
- K-pop / K-drama visual aesthetic
- Cena cultural autêntica (templo japonês, hanok coreano, jardim chinês)
- Personagem com proporções/feições asiáticas (Flux/SDXL tende a default westernized)

## Modelos disponíveis

### Lumina-Next (japonês/anime forte)
| Atributo | Valor |
|----------|-------|
| Path | `${COMFYUI_HOME}/models/checkpoints/lumina-next.safetensors` |
| Especialidade | Anime, manga, pose control forte |
| Text encoder | gemma_2_2b_fp16 |
| Resolução | 1024×1024 nativo, suporta aspect ratios variados |
| Steps | 40-60 |

### Kolors (qualidade MidJourney-like, foco geral asiático)
| Atributo | Valor |
|----------|-------|
| Path | `${COMFYUI_HOME}/models/checkpoints/kolors.safetensors` |
| Especialidade | Aesthetic asiático genérico, mood photos, K-style |
| Origem | Kuaishou (chinesa) |
| Resolução | 1024×1024 |
| Steps | 50 |

### Hunyuan-DiT (cultural chinês profundo)
| Atributo | Valor |
|----------|-------|
| Path | `${COMFYUI_HOME}/models/diffusion_models/hunyuan-dit/` |
| Especialidade | Cenas culturais chinesas, caligrafia, paisagem clássica |
| Origem | Tencent |
| Resolução | 1024×1024 |
| Steps | 50 |

## Decision tree

```
Pedido contém "anime", "manga", "Studio Ghibli", personagem cartoon japonês?
  → Lumina-Next

Pedido contém "K-pop", "Korean", "Kuaishou aesthetic", foto-realista mas asiática?
  → Kolors

Pedido contém "Chinese", "calligraphy", "ink painting", "Tang dynasty", paisagem clássica?
  → Hunyuan-DiT

Genérico "asian" sem especificar?
  → Kolors (mais versátil)
```

## Workflows ComfyUI

Workflow base por modelo em:
- `${COMFYUI_HOME}/user/default/workflows/lumina-anime.json`
- `${COMFYUI_HOME}/user/default/workflows/kolors-asian.json`
- `${COMFYUI_HOME}/user/default/workflows/hunyuan-dit-cultural.json`

### Lumina-Next nodes
```
CheckpointLoaderSimple → lumina-next
GemmaTextEncode → "{prompt}"
EmptyLatent → 1024×1024
KSampler → steps=50, cfg=4.0, sampler=euler_ancestral, scheduler=normal
VAEDecode → sdxl_vae (compatível)
SaveImage
```

### Kolors nodes
```
CheckpointLoaderSimple → kolors
CLIPTextEncode → "{prompt}"
EmptyLatent → 1024×1024
KSampler → steps=50, cfg=5.5, sampler=dpmpp_2m, scheduler=karras
VAEDecode + SaveImage
```

## Prompt patterns

### Anime (Lumina-Next)
```
anime illustration, soft hand-painted background style, {character/scene description},
soft pastel colors, dreamy atmosphere, detailed background,
masterpiece, best quality, 8k
```

### Manga (Lumina-Next)
```
manga panel, black and white ink illustration, {scene},
dynamic action lines, screentone shading, dramatic angle, classic shonen manga style
```

### K-pop visual (Kolors)
```
Korean pop aesthetic, {subject}, vibrant neon lighting,
modern Seoul cityscape background, fashion photography,
glossy magazine cover quality, photorealistic
```

### Chinese ink (Hunyuan-DiT)
```
traditional Chinese ink painting, 水墨画, {scene},
flowing brushstrokes, mountain mist, calligraphy accents,
silk scroll texture, classical Tang dynasty aesthetic
```

### Japanese garden (Lumina ou Kolors)
```
Japanese zen garden, raked sand patterns, moss-covered stones,
maple tree in autumn, traditional wooden bridge, soft natural lighting,
serene atmosphere, photorealistic detailed
```

## Limitações de cada modelo

| Modelo | Pontos fortes | Limitações |
|--------|---------------|------------|
| Lumina-Next | Anime, pose control | Fraco em fotorrealismo, cena complexa |
| Kolors | Versatilidade asiática, mood | Texto integrado fraco |
| Hunyuan-DiT | Cultural chinês autêntico | Lento (~1min/img), prompts em chinês funcionam melhor |

## Output esperado

```
=== IMG-ASIAN GENERATION ===

Estilo:     Anime (Studio Ghibli)
Modelo:     Lumina-Next
Resolução:  1024×1024
Prompt:     "{prompt}"
Steps:      50
Tempo gen:  ~35s
VRAM peak:  12 GB
Saída:      ${COMFYUI_HOME}/output/lumina_asian_00007_.png
```

## Combinações úteis

### Personagem anime consistente
```
Lumina-Next + IP-Adapter Plus (mesma referência) + variações de pose
→ mesma char em 5 cenas
```

### Mascote em estilo anime
```
1. /img-character (Flux+PuLID) gera mascot base
2. Treina uma LoRA com cerca de 20 imagens do mascote em estilo anime (ferramenta de treino à parte)
3. Aplica LoRA em Lumina-Next → mascote em qualquer cena anime
```

## Notas

- Modelos chineses são mais "censurados" que Flux em conteúdos políticos/sensíveis — checar antes de gerar
- Hunyuan-DiT aceita prompts em chinês simplificado (功能性) — pode melhorar autenticidade
- Pra animação anime, Lumina-Next gen frames + AnimateDiff Lightning combina bem
