# Task: Extract YouTube Thumbnail

> **Agente:** style-extractor (Iris)
> **Tipo:** Extraction (YouTube thumbnail capture + analysis)

## Objetivo

Capturar thumbnail de um vídeo YouTube em alta resolução e extrair seu Style DNA para inspirar gerações originais.

## Pre-conditions

- URL de vídeo YouTube válida
- Conexão com internet disponível

## Execution Steps

### Step 1: Receber URL do YouTube

```
INPUT
━━━━━━━━━━━━━━━━━━━━━━
URL: https://youtube.com/watch?v=XXXXXXXXXXX
```

Formatos aceitos:
- `https://youtube.com/watch?v=VIDEO_ID`
- `https://youtu.be/VIDEO_ID`
- `https://youtube.com/shorts/VIDEO_ID`

### Step 2: Capturar Thumbnail em Alta Resolução

YouTube disponibiliza thumbnails em várias resoluções:

```
THUMBNAIL URLs (por prioridade de resolução):
━━━━━━━━━━━━━━━━━━━━━━
1. maxresdefault (1280x720):
   https://img.youtube.com/vi/{VIDEO_ID}/maxresdefault.jpg

2. sddefault (640x480):
   https://img.youtube.com/vi/{VIDEO_ID}/sddefault.jpg

3. hqdefault (480x360):
   https://img.youtube.com/vi/{VIDEO_ID}/hqdefault.jpg

4. mqdefault (320x180):
   https://img.youtube.com/vi/{VIDEO_ID}/mqdefault.jpg
```

**Estratégia:** Tentar `maxresdefault` primeiro, cair para `sddefault` se não disponível.

### Step 3: Salvar Thumbnail

```python
import urllib.request, os, re

def extract_video_id(url):
    """Extrair VIDEO_ID de qualquer formato de URL YouTube."""
    patterns = [
        r'(?:v=|\/v\/|youtu\.be\/)([a-zA-Z0-9_-]{11})',
        r'(?:shorts\/)([a-zA-Z0-9_-]{11})',
    ]
    for pattern in patterns:
        match = re.search(pattern, url)
        if match:
            return match.group(1)
    return None

def download_thumbnail(video_id, output_dir="./references/youtube"):
    """Download thumbnail na melhor resolução disponível."""
    os.makedirs(output_dir, exist_ok=True)

    resolutions = [
        ("maxresdefault", "1280x720"),
        ("sddefault", "640x480"),
        ("hqdefault", "480x360"),
    ]

    for res_name, res_size in resolutions:
        url = f"https://img.youtube.com/vi/{video_id}/{res_name}.jpg"
        output_path = f"{output_dir}/{video_id}_{res_name}.jpg"
        try:
            urllib.request.urlretrieve(url, output_path)
            # Verificar se não é placeholder (tamanho > 5KB)
            if os.path.getsize(output_path) > 5000:
                print(f"Downloaded: {res_name} ({res_size})")
                return output_path
            else:
                os.remove(output_path)
        except Exception:
            continue

    return None

# Uso
video_id = extract_video_id("https://youtube.com/watch?v=XXXXXXXXXXX")
thumbnail_path = download_thumbnail(video_id)
```

### Step 4: Analisar Thumbnail

Após captura, Iris analisa a thumbnail com foco em elementos específicos de YouTube:

```
YOUTUBE THUMBNAIL ANALYSIS
━━━━━━━━━━━━━━━━━━━━━━
Video: {título do vídeo}
Channel: {nome do canal}
Views: {estimativa de views}
Resolution: {WxH captured}

ELEMENTOS YOUTUBE-SPECIFIC:
- Face Expression: {tipo de expressão dominante}
- Text Overlay: {sim/não, conteúdo, estilo}
- Color Strategy: {contraste alto, cores vibrantes, etc.}
- Click Bait Level: {subtle | moderate | aggressive}
- Composition Pattern: {face-dominant | split-screen | graphic-heavy}
```

### Step 5: Extrair Style DNA

Executar extração completa de Style DNA (task: extract-style-dna.md) com atenção especial a:

1. **Cores vibrantes** — Thumbnails YouTube usam cores mais saturadas
2. **Expressão facial** — Elemento central do CTR
3. **Texto bold** — Estilo tipográfico de alto impacto
4. **Composição compacta** — Tudo precisa funcionar em 120x67px
5. **Contraste extremo** — Legibilidade em miniatura

### Step 6: Gerar Relatório

```
📊 YOUTUBE THUMBNAIL EXTRACTION REPORT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Source: {youtube_url}
Video: "{título}"
Thumbnail: {path_to_saved_file}
Resolution: {WxH}

STYLE DNA SUMMARY:
  Palette: {3 cores hex principais}
  Composition: {layout_type}
  Lighting: {style}
  Mood: {primary_mood}
  CTR Elements: {lista dos elementos de CTR identificados}

PROMPT KEYWORDS EXTRACTED:
  Positive: "{keywords para prompt}"
  Negative: "{keywords para negative prompt}"

ORIGINALITY NOTE:
  Este DNA será usado como INSPIRAÇÃO.
  O output gerado terá composição e estilo próprios.

Status: ✅ Ready for Muse
```

## Batch Mode

Para extrair múltiplas thumbnails de uma vez:

```
BATCH EXTRACTION
━━━━━━━━━━━━━━━━━━━━━━
URLs:
  [1] https://youtube.com/watch?v=AAA
  [2] https://youtube.com/watch?v=BBB
  [3] https://youtube.com/watch?v=CCC

Mode: individual | combined-dna
```

- **individual**: Gera Style DNA separado para cada thumbnail
- **combined-dna**: Analisa todas e gera 1 DNA híbrido combinado

## Post-conditions

- Thumbnail salva em `./references/youtube/`
- Style DNA Profile gerado
- Prompt keywords prontos para Muse
- Relatório de extração documentado
