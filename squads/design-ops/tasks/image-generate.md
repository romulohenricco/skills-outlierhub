# Generate Image via Nano Banana

> Task ID: image-generate
> Owner: `design-chief`
> Version: 3.1.0
> **Execution Type:** `Agent`
> **Dependencies:** depends_on: `[]` · enables: `[image-batch, prompt-refine]` · workflow: `any`
> **On Fail:** If Gemini CLI fails → fall back to OpenRouter REST API. If both fail → check the API keys, NANOBANANA_MODEL and the Nano Banana extension install.

## Description

Generate a single image using Google Gemini models (Nano Banana) via **Gemini CLI** (primary) or **OpenRouter REST API** (fallback). All prompts MUST follow the SCDS framework (Subject, Setting, Style, Technical). This is the foundational generation task — all other image tasks build on this.

## Output Schema
- **produces:** `{output_dir}/{filename}.png` + `{output_dir}/generation-log.yaml`
- **format:** PNG image + YAML metadata
- **consumed_by:** logo-curate, prompt-refine, image-batch

## Related Checklists
- `squads/design-ops/checklists/design-fidelity-checklist.md`
- `squads/design-ops/checklists/design-handoff-checklist.md`

## Prerequisites

- **Primary:** `gemini` CLI installed (`npm i -g @google/gemini-cli`) + `GEMINI_API_KEY` in `.env`
- **Primary (image key):** the extension reads the same key from `NANOBANANA_API_KEY`
- **Primary (model):** set `NANOBANANA_MODEL` to one of the IDs below. The extension README still shows `gemini-3.1-flash-image-preview` as the default, and Google shut that ID down on 2026-06-25
- **Primary (extension):** Nano Banana extension installed (`gemini extensions install https://github.com/gemini-cli-extensions/nanobanana`)
- **Fallback:** `OPENROUTER_API_KEY` in `.env` (REST API, used only if Gemini CLI fails)
- Structured SCDS prompt (never generate from raw/unstructured input)
- User approval of prompt before generation

## Provider Selection

```
IF gemini CLI available AND GEMINI_API_KEY and NANOBANANA_API_KEY set
  → use Gemini CLI with Nano Banana extension (primary)
  ON FAIL → IF OPENROUTER_API_KEY set → use OpenRouter REST API (fallback)
ELSE IF OPENROUTER_API_KEY set
  → use OpenRouter REST API (only option)
ELSE
  → ABORT: no provider configured
```

## Workflow

### Interactive Elicitation

1. **Validate SCDS Prompt**
   - Confirm all 4 SCDS components are present: SUBJECT, SETTING, STYLE, TECHNICAL
   - If any component is missing, construct it from context or ask user
   - Display the complete SCDS prompt for approval

2. **Confirm Technical Specs**
   - Aspect ratio (default: 1:1)
   - Resolution (default: 1K to explore; 2K to refine, 4K only for the final file)
   - Price per image (2026-12-16), to show before the GO: 2.5 Flash $0.039 (1K only); 3.1 Flash $0.067 (1K), $0.101 (2K), $0.151 (4K); 3 Pro $0.134 (1K and 2K), $0.24 (4K)
   - Model selection:
     - `gemini-3.1-flash-image` — Latest, speed-optimized (default)
     - `gemini-2.5-flash-image` — Fast, cost-effective (1K only)
     - `gemini-3-pro-image` — Best quality, text rendering

3. **User Approval**
   - Show final prompt + specs
   - Wait for explicit GO before generating

### Steps

1. **Validate Environment**
   - Check `gemini` CLI: `which gemini`
   - Check `GEMINI_API_KEY` and `NANOBANANA_API_KEY` in `.env` or environment
   - Check Nano Banana extension: `gemini extensions list` (look for `nanobanana`)
   - If extension missing → install: `gemini extensions install https://github.com/gemini-cli-extensions/nanobanana`
   - If CLI not available → fall back to OpenRouter REST API
   - Log selected provider

2. **Construct & Execute — Gemini CLI (Primary)**

   **Option A: Nano Banana Extension `/generate` command (preferred)**
   ```bash
   # The documented /generate options are --count, --styles, --variations, --format, --seed and --preview.
   # Aspect ratio, resolution and exclusions go in the prompt text. Images are saved to ./nanobanana-output/.
   export NANOBANANA_MODEL="{model}"
   gemini -p "/generate {scds_prompt}. Aspect ratio {aspect_ratio}, resolution {resolution}. Avoid: {negative_prompt}. --count=1" \
     --yolo
   mkdir -p "{output_dir}"
   mv "$(ls -t nanobanana-output/*.png | head -n 1)" "{output_dir}/{filename}.png"
   ```

   **Option B: Native prompt (if extension unavailable)**
   Without the extension, the CLI may have no image tool. Check that a PNG was really saved; if not, use the REST fallback.
   ```bash
   gemini -p "Generate an image with these specifications:
   [SUBJECT]: {subject}
   [SETTING]: {setting}
   [STYLE]: {style}
   [TECHNICAL]: Aspect ratio {aspect_ratio}, resolution {resolution}
   Negative prompt: {negative_prompt}
   Save the image to {output_dir}/{filename}.png" \
     --yolo
   ```

3. **Execute — OpenRouter REST API (Fallback)**

   Only if Gemini CLI failed or unavailable:
   ```bash
   curl -s -X POST \
     "https://openrouter.ai/api/v1/images" \
     -H "Authorization: Bearer $OPENROUTER_API_KEY" \
     -H "Content-Type: application/json" \
     -d '{
       "model": "google/{model}",
       "prompt": "{scds_prompt}. Avoid: {negative_prompt}",
       "aspect_ratio": "{aspect_ratio}",
       "resolution": "{resolution}"
     }'
   ```
   - Leave `resolution` out with `google/gemini-2.5-flash-image`
   - The image comes as base64 in `data[0].b64_json`: decode and save as PNG

4. **Verify Output**
   - Check: file exists at `{output_dir}/{filename}.png`
   - Check: file size > 0 — retry with simplified prompt if empty
   - Extract any text commentary from Gemini response

5. **Log Generation**
   - Append to `{output_dir}/generation-log.yaml`:
     ```yaml
     - id: "{uuid}"
       timestamp: "{ISO-8601}"
       provider: "gemini-cli|openrouter"
       method: "extension-generate|native-prompt|pipe|rest-api"
       model: "{model}"
       prompt: "{scds_prompt}"
       negative_prompt: "{negative_prompt}"
       aspect_ratio: "{aspect_ratio}"
       resolution: "{resolution}"
       output_file: "{filename}.png"
       file_size_kb: {size}
       status: "success"
       fallback_used: false
     ```

6. **Present Result**
   - Display generated image path
   - Show prompt used for reproducibility
   - Show provider + method used
   - Offer next steps: refine (prompt-refine), batch variations (image-batch), or approve

## API Reference

### Gemini CLI (Primary)

| Property | Value |
|---|---|
| **Binary** | `gemini` (installed via `npm i -g @google/gemini-cli`) |
| **Version** | >= 0.31.0 |
| **Extension** | `nanobanana` (via `gemini extensions install`) |
| **Auth** | `GEMINI_API_KEY` for the CLI and `NANOBANANA_API_KEY` for the extension (same key) |
| **Image model** | `NANOBANANA_MODEL` environment variable |
| **Headless mode** | `gemini -p "prompt" --yolo` (approves every Gemini CLI action; use it only with prompts you wrote) |
| **Commands** | `/generate`, `/edit`, `/restore`, `/icon`, `/pattern`, `/diagram` |
| **Models** | `gemini-3.1-flash-image`, `gemini-2.5-flash-image`, `gemini-3-pro-image` |
| **Aspect Ratios** | 1:1, 16:9, 9:16, 4:3, 3:4, 3:2, 2:3, 4:5, 5:4, 21:9, + more |
| **Resolutions** | 1K, 2K, 4K (`gemini-2.5-flash-image`: 1K only) |
| **Cost** | No free tier for image models: ~$0.04 to $0.24 per image (2026-12-16) |

### OpenRouter REST API (Fallback)

| Property | Value |
|---|---|
| **Endpoint** | `https://openrouter.ai/api/v1/images` |
| **Auth** | `Authorization: Bearer $OPENROUTER_API_KEY` |
| **Models** | `google/gemini-2.5-flash-image`, `google/gemini-3.1-flash-image`, `google/gemini-3-pro-image` |
| **Aspect Ratios** | 1:1, 16:9, 9:16, 4:3, 3:4, 3:2, 2:3 |
| **Resolutions** | 1K, 2K, 4K |

## Output

| Artifact | Location | Description |
|---|---|---|
| Generated image | `{output_dir}/{filename}.png` | The generated image |
| Generation log | `{output_dir}/generation-log.yaml` | Metadata + prompt + provider for reproducibility |

## Anti-Patterns

- **"Prompt dumping"** — Sending raw user input without SCDS structuring. ALWAYS parse into SCDS first
- **"Resolution gambling"** — Using 4K for exploratory generations. Use 1K for exploration, 2K for refinement, 4K for final only
- **"Single-shot syndrome"** — Generating one image and calling it done. Always offer variations or refinement paths
- **"Negative prompt neglect"** — Skipping negative prompts. ALWAYS include baseline negatives
- **"REST when CLI works"** — Using OpenRouter when Gemini CLI is available. CLI is always preferred
- **"Skipping extension"** — Calling Gemini CLI without the Nano Banana extension. The extension provides better image generation commands

## Failure Handling

- **Gemini CLI not installed:** `npm i -g @google/gemini-cli`, then retry
- **Nano Banana extension missing:** `gemini extensions install https://github.com/gemini-cli-extensions/nanobanana`
- **GEMINI_API_KEY missing:** Fall back to OpenRouter if available
- **Gemini CLI timeout/error:** Fall back to OpenRouter REST API
- **OpenRouter also fails:** Abort with clear error listing both issues
- **Empty/corrupt image:** Simplify prompt, reduce resolution to 1K, retry
- **Rate limit:** Wait 30s, retry up to 3 times

## Success Criteria

- [ ] SCDS prompt validated before generation
- [ ] User approved prompt before execution
- [ ] Gemini CLI attempted first (if available)
- [ ] Image file saved and non-empty
- [ ] Generation log updated with provider + method + full metadata
- [ ] Prompt documented for reproducibility

## Handoff

```yaml
to: "{requesting_agent}"
pass:
  - image_path: "{output_dir}/{filename}.png"
  - prompt_used: "{scds_prompt}"
  - generation_id: "{uuid}"
  - log_path: "{output_dir}/generation-log.yaml"
  - provider_used: "gemini-cli|openrouter"
```

## MEGABRAIN Contract

Domain: Tactical
atomic_layer: Atom
executor: design-chief
Input:
- project_context
- design_system_context
Output:
- image_generate_artifact
pre_condition:
- escopo do artefato e caminho alvo definidos
post_condition:
- artefato pronto para handoff e revisão
performance:
- produzir saída auditável com critérios explícitos
Completion Criteria:
- artefato principal gerado
- recomendações ou estrutura documentadas
- pronto para próximo gate
