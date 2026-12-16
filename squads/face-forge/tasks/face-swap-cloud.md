# Task: Face Swap Cloud

## Metadata
```yaml
id: face-swap-cloud
agent: forge-lead
version: 2.1.0
category: generation
```

## Purpose
Injetar o rosto do usuario na cena gerada usando PiAPI face swap cloud.

## Autorização (bloqueante)
Antes de enviar qualquer imagem: só usar a foto da própria pessoa que está pedindo ou de quem autorizou por escrito o uso da imagem; sem autorização, gerar a cena sem rosto identificável. Confirmar com o usuário e registrar a resposta no output.
Não usar para simular falas, atos, endosso ou nudez de ninguém.

## Input
```yaml
scene_image: path/to/scene.png  # Imagem gerada pelo Gemini
face_image: path/to/face.png    # Rosto de referencia do usuario
mode: single | multi            # 1 rosto (o maior da cena) ou multiplos
swap_faces_index: "0,1"         # so no modo multi: rostos da foto de referencia, na ordem em que entram
target_faces_index: "0,1"       # so no modo multi: rostos da cena que serao trocados
```

## Tool: PiAPI (unico provider)
```yaml
provider: PiAPI
endpoint: "POST https://api.piapi.ai/api/v1/task"
status: "GET https://api.piapi.ai/api/v1/task/{task_id}"
auth: "x-api-key: $PIAPI_API_KEY"
model: "Qubico/image-toolkit"
limits: "cada imagem com menos de 2048 x 2048"
cost:
  single: "$0.02/image"   # a pagina do produto diz $0.02; a especificacao da API, $0.01
  multi: "$0.015/image"
```

## Execution Steps

### 1. Validate Inputs
```bash
# Parar se não houver confirmação de autorização de uso do rosto
[ "$FACE_AUTHORIZED" != "yes" ] && echo "❌ Confirme a autorização de uso do rosto" && exit 1

# Verificar se imagens existem
[ ! -f "$SCENE_IMAGE" ] && echo "❌ Scene image not found" && exit 1
[ ! -f "$FACE_IMAGE" ] && echo "❌ Face image not found" && exit 1

# Verificar API key
[ -z "$PIAPI_API_KEY" ] && echo "❌ PIAPI_API_KEY not set. Run *setup-env" && exit 1
```

### 2. Prepare Images
```bash
# A PiAPI recusa imagem com 2048 px ou mais de lado. A cena em 2K do Gemini passa disso: gere em 1K ou reduza uma copia antes.
# As imagens vão em arquivo: em argumento de linha de comando, uma foto comum passa do limite de tamanho.
# Rode os passos 2 a 5 no mesmo shell.
TASK_TYPE=face-swap; INDICES=""
if [ "$MODE" = "multi" ]; then
  # Os rostos sao numerados a partir de 0, em geral da esquerda para a direita. Confira o resultado.
  TASK_TYPE=multi-face-swap
  INDICES=$(printf ',"swap_faces_index":"%s","target_faces_index":"%s"' "${SWAP_FACES_INDEX:-0,1}" "${TARGET_FACES_INDEX:-0,1}")
fi
BODY_FILE=$(mktemp)
{
  printf '{"model":"Qubico/image-toolkit","task_type":"%s","input":{"target_image":"' "$TASK_TYPE"; base64 < "$SCENE_IMAGE" | tr -d '\n'
  printf '","swap_image":"'; base64 < "$FACE_IMAGE" | tr -d '\n'
  printf '"%s}}' "$INDICES"
} > "$BODY_FILE"
```

### 3. Call PiAPI Face Swap
```bash
campo() { node -p 'const r = JSON.parse(require("fs").readFileSync(0, "utf8")).data ?? {}; '"$1"; }   # le um campo da resposta
TASK_ID=$(curl -s -X POST "https://api.piapi.ai/api/v1/task" \
  -H "x-api-key: $PIAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -d @"$BODY_FILE" | campo 'r.task_id ?? ""')
rm -f "$BODY_FILE"   # contem as fotos
[ -z "$TASK_ID" ] && echo "❌ A PiAPI nao criou a tarefa" && exit 1
```

### 4. Poll for Result
```bash
for i in $(seq 1 60); do
  RESPOSTA=$(curl -s "https://api.piapi.ai/api/v1/task/$TASK_ID" -H "x-api-key: $PIAPI_API_KEY")
  STATUS=$(printf '%s' "$RESPOSTA" | campo 'String(r.status).toLowerCase()')
  case "$STATUS" in completed|failed) break ;; esac
  sleep 2
done
[ "$STATUS" != "completed" ] && echo "❌ Troca nao concluida: $RESPOSTA" && exit 1
RESULT_URL=$(printf '%s' "$RESPOSTA" | campo 'r.output?.image_url ?? ""')
```

### 5. Download Result
```bash
# A PiAPI apaga a imagem depois de tres dias.
OUTPUT_FILE="outputs/face-forge/final_$(date +%Y%m%d_%H%M%S).png"
mkdir -p outputs/face-forge
curl -fsS -o "$OUTPUT_FILE" "$RESULT_URL"
```

### 6. Quality Validation
- [ ] Rosto integrado naturalmente
- [ ] Iluminacao consistente com a cena
- [ ] Sem bordas visiveis ou artefatos
- [ ] Proporcoes faciais corretas
- [ ] Expressao adequada ao contexto

## Output
```yaml
final_image: path/to/final/image.png
tool_used: piapi
swap_quality_score: 0-100
cost: number
metadata:
  processing_time: number
  face_detection_confidence: number
```

## Quality Metrics
| Metrica | Peso | Descricao |
|---------|------|-----------|
| Face Detection | 20% | Rosto detectado corretamente |
| Blend Quality | 30% | Integracao natural com a cena |
| Lighting Match | 20% | Iluminacao consistente |
| Proportion | 15% | Proporcoes faciais corretas |
| Artifacts | 15% | Ausencia de artefatos visiveis |

## Cost Reference
| Mode | Cost/Image | Speed |
|------|------------|-------|
| Single face | ~$0.02 | 5-10s |
| Multi-face | ~$0.015 | 10-15s |

## Troubleshooting
| Problema | Causa | Solucao |
|----------|-------|---------|
| Face Not Detected | Rosto pequeno ou perfil | Imagem frontal, rosto >20% do frame |
| Lighting Mismatch | Iluminacao diferente | Foto de referencia com luz parecida com a da cena |
| Unnatural Blend | Resolucao ou tom diferente | Igualar a resolucao das duas imagens |
| Rosto errado trocado | Varias pessoas na cena | Modo multi com os indices dos rostos |
| Artifacts | Cabelo/acessorios complexos | Referencia com fundo simples |
