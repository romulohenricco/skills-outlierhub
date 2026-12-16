#!/usr/bin/env python3
"""
Face Forge Squad — Style Intent Parser
=======================================
Converte linguagem natural em parâmetros de geração.

O catálogo é usado como TEMPLATE DE POSICIONAMENTO (estrutura),
não como clonagem. Criatividade é controlada por creative_freedom.

USO:
  python scripts/style_intent_parser.py "tons agressivos para design futurista capa youtube"
  python scripts/style_intent_parser.py "fogo intenso capa de curso 9:16"
  python scripts/style_intent_parser.py "premium dark thriller story"

GERA:
  - catalog selecionado (ou null para criação original)
  - formato detectado
  - energy level
  - palette_family
  - prompt completo
  - elemento density por formato
"""

import argparse
import json
import os
import re
import sys
import time
from pathlib import Path
from typing import Optional

# Fix Windows console encoding
if sys.platform == "win32":
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    sys.stderr.reconfigure(encoding="utf-8", errors="replace")

try:
    import yaml
except ImportError:
    print("pip install pyyaml")
    sys.exit(1)

SQUAD_ROOT = Path(__file__).parent.parent
CONFIG_DIR = SQUAD_ROOT / "config"
CATALOGS_DIR = SQUAD_ROOT / "catalogs"
INTENT_MAP_PATH = CONFIG_DIR / "intent-map.yaml"


def load_intent_map() -> dict:
    with open(INTENT_MAP_PATH, encoding="utf-8") as f:
        return yaml.safe_load(f)


def normalize(text: str) -> str:
    """Normaliza texto: lowercase, sem acentos para matching."""
    text = text.lower()
    replacements = {
        "ã": "a", "â": "a", "á": "a", "à": "a",
        "ê": "e", "é": "e", "è": "e",
        "í": "i", "î": "i",
        "ó": "o", "ô": "o", "õ": "o",
        "ú": "u", "û": "u", "ü": "u",
        "ç": "c", "ñ": "n",
    }
    for orig, rep in replacements.items():
        text = text.replace(orig, rep)
    return text


def detect_dimension(text_normalized: str, dimension: dict) -> Optional[tuple[str, dict]]:
    """
    Detecta qual variante de uma dimensão está presente no texto.
    Retorna (variant_name, variant_data) ou None.
    """
    best_match = None
    best_count = 0

    for variant_name, variant_data in dimension.items():
        keywords = variant_data.get("keywords", [])
        count = sum(1 for kw in keywords if normalize(kw) in text_normalized)
        if count > best_count:
            best_count = count
            best_match = (variant_name, variant_data)

    return best_match if best_count > 0 else None


def parse_intent(user_text: str, intent_map: dict) -> dict:
    """
    Analisa o texto e extorna estrutura de parâmetros.

    Returns:
        {
          "raw_input": str,
          "detected": {...},
          "params": {...},
          "prompt_params": {...},
          "catalog": str | None,
          "format": str,
          "creative_freedom": float,
          "warnings": [...]
        }
    """
    text_norm = normalize(user_text)
    dims = intent_map.get("dimensions", {})
    result = {
        "raw_input": user_text,
        "detected": {},
        "params": {},
        "prompt_params": {},
        "catalog": None,
        "format": "9_16_vertical",
        "creative_freedom": 0.4,  # default: template only
        "composition_template": "portrait_upper",
        "warnings": [],
    }

    # ── ENERGIA ──────────────────────────────────────────────────────
    energy_match = detect_dimension(text_norm, dims.get("energy", {}))
    if energy_match:
        result["detected"]["energy"] = energy_match[0]
        result["params"]["energy"] = energy_match[0]
        result["params"]["modifiers"] = energy_match[1].get("modifiers", {})
    else:
        result["detected"]["energy"] = "high"  # default
        result["params"]["energy"] = "high"

    # ── ERA VISUAL ────────────────────────────────────────────────────
    era_match = detect_dimension(text_norm, dims.get("era", {}))
    if era_match:
        result["detected"]["era"] = era_match[0]
        catalog_hint = era_match[1].get("catalog_hint")
        if catalog_hint:
            result["catalog"] = catalog_hint
        style_descs = era_match[1].get("style_descriptors", [])
        result["params"]["era"] = era_match[0]
        result["params"]["style_descriptors"] = style_descs
    else:
        result["detected"]["era"] = None

    # ── PALETA ────────────────────────────────────────────────────────
    palette_match = detect_dimension(text_norm, dims.get("palette", {}))
    if palette_match:
        result["detected"]["palette"] = palette_match[0]
        result["params"]["palette_family"] = palette_match[1].get("palette_family", "custom")
        result["params"]["palette_colors"] = palette_match[1].get("colors", {})
        # Paleta explícita sobrescreve catalog_hint da era
        if palette_match[0] == "fire":
            result["catalog"] = result["catalog"] or "estilo-fogo"
        elif palette_match[0] == "teal_cool":
            result["catalog"] = result["catalog"] or "estilo-teal"
    else:
        result["detected"]["palette"] = None

    # ── FORMATO ──────────────────────────────────────────────────────
    format_match = detect_dimension(text_norm, dims.get("format", {}))
    if format_match:
        result["detected"]["format"] = format_match[0]
        result["format"] = format_match[1].get("format_id", "9_16_vertical")
        result["params"]["resolution"] = format_match[1].get("resolution", "1080x1920")
        result["params"]["format_composition"] = format_match[1].get("composition", "")
        result["params"]["workflow"] = format_match[1].get("workflow", "instantid_sdxl")
    else:
        result["detected"]["format"] = "vertical_cover"
        result["params"]["resolution"] = "1080x1920"
        result["params"]["workflow"] = "instantid_sdxl"

    # ── MODO CRIATIVO ─────────────────────────────────────────────────
    creative_match = detect_dimension(text_norm, dims.get("creative_mode", {}))
    if creative_match:
        result["detected"]["creative_mode"] = creative_match[0]
        result["creative_freedom"] = creative_match[1].get("creative_freedom", 0.4)
        result["params"]["creative_behavior"] = creative_match[1].get("behavior", "")
        if creative_match[0] == "original":
            result["catalog"] = None  # Criação do zero — sem catálogo
            result["warnings"].append(
                "Modo ORIGINAL: sem catalogo de referencia. "
                "Gerando inteiramente a partir dos descritores de estilo."
            )
    else:
        result["detected"]["creative_mode"] = "template_only"

    # ── ELEMENT ALLOCATION POR FORMATO ───────────────────────────────
    elem_alloc = intent_map.get("element_allocation", {})
    fmt_key = result["format"]
    alloc = elem_alloc.get(fmt_key, elem_alloc.get("9_16_modulo", {}))
    result["params"]["element_allocation"] = alloc

    # ── COMPOSITION TEMPLATE ─────────────────────────────────────────
    if result["catalog"]:
        cat_template = intent_map.get("catalog_as_template", {}).get(result["catalog"], {})
        result["composition_template"] = cat_template.get("composition_reference", "portrait_upper")
        result["params"]["structural_rules"] = cat_template.get("structural_rules", [])
        result["params"]["can_override"] = cat_template.get("can_override", [])

    comp_templates = intent_map.get("composition_templates", {})
    result["params"]["composition"] = comp_templates.get(result["composition_template"], {})

    return result


def build_creative_prompt(parsed: dict, intent_map: dict) -> dict:
    """
    Constrói positive/negative prompts a partir dos parâmetros.
    O catálogo fornece ESTRUTURA, não cores/estilo (se creative_freedom > 0.3).
    """
    params = parsed["params"]
    energy = parsed["params"].get("energy", "high")
    era = parsed["detected"].get("era")
    palette = parsed["detected"].get("palette")
    fmt = parsed["format"]
    creative_freedom = parsed["creative_freedom"]
    catalog = parsed["catalog"]

    # ── BLOCO: Fotografia base ─────────────────────────────────────
    base = "professional portrait photography"
    if fmt == "youtube_thumb":
        base = "close-up portrait photography, face occupies 60% of frame"
    elif fmt == "16_9_horizontal":
        base = "professional portrait photography wide shot"

    # ── BLOCO: Posicionamento (do catálogo ou padrão) ──────────────
    comp = params.get("composition", {})
    face_pct = comp.get("face_vertical_pct", 25)
    subject_pct = comp.get("subject_height_pct", 65)

    composition_block = (
        f"subject positioned at {face_pct}% from top, "
        f"portrait from waist to head, "
        f"subject occupies {subject_pct}% of frame height"
    )

    if fmt == "youtube_thumb":
        composition_block = "extreme close-up, face dominant, head and shoulders only"
    elif fmt == "16_9_horizontal":
        composition_block = "subject positioned right-third of frame, space left for text"

    # ── BLOCO: Iluminação / Paleta ─────────────────────────────────
    # Se creative_freedom > 0.3 E a paleta é diferente do catálogo, sobrescreve
    style_descriptors = params.get("style_descriptors", [])
    palette_colors = params.get("palette_colors", {})
    palette_family = params.get("palette_family", "dark-cinematic")

    lighting_block = ""
    neg_palette_block = ""

    if palette == "fire" or (catalog == "estilo-fogo" and creative_freedom < 0.5):
        lighting_block = (
            "fire backlight from below and behind subject, "
            "orange-red fire glow #FF6030, "
            "amber rim light on edges #FF8800, "
            "near-black background #272121, "
            "ember particles floating upward, "
            "dramatic extreme shadows"
        )
        neg_palette_block = "teal, cyan, blue light, cool tones"

    elif palette == "teal_cool" or (catalog == "estilo-teal" and creative_freedom < 0.5):
        lighting_block = (
            "teal electric rim light from left #00C8E8, "
            "warm amber backlight from right #F5A623, "
            "near-black background #050508, "
            "bilateral split lighting"
        )
        neg_palette_block = "orange fire, warm dominant, single warm light"

    elif palette == "purple_neon":
        lighting_block = (
            "purple-violet neon rim light from left #9B30FF, "
            "deep magenta backlight #CC0055, "
            "near-black background #05000A, "
            "synthwave neon glow, "
            "dramatic shadows"
        )
        neg_palette_block = "teal, orange, warm tones"

    elif palette == "gold":
        lighting_block = (
            "gold-amber rim light #FFD700, "
            "warm backlight #FFA500, "
            "deep dark background #0A0800, "
            "luxurious golden glow, "
            "premium dramatic shadows"
        )
        neg_palette_block = "teal, blue, cool tones"

    elif palette == "monochrome":
        lighting_block = (
            "stark white rim light, "
            "deep black background, "
            "high contrast black and white, "
            "no color, grayscale"
        )
        neg_palette_block = "color, teal, orange, any hue"

    else:
        # Default: dark cinematic
        lighting_block = (
            "cinematic rim light, "
            "dark atmospheric background, "
            "dramatic shadows, "
            "professional photography lighting"
        )

    # Se há descritores de estilo da era E creative_freedom > 0.3, adiciona-os
    if style_descriptors and creative_freedom > 0.3:
        lighting_block += ", " + ", ".join(style_descriptors[:3])

    # ── BLOCO: Energia / Expressão ────────────────────────────────
    energy_mods = params.get("modifiers", {})
    expression = energy_mods.get("expression_override", "powerful-confident")

    expression_block = {
        "determined-aggressive": "determined aggressive expression, intense direct gaze, fierce energy",
        "powerful-confident": "confident powerful expression, direct camera gaze, controlled authority",
        "calm-confident": "calm confident expression, subtle power, direct gaze, refined presence",
        "explosive": "explosive energy expression, intense fierce gaze",
    }.get(expression, "confident expression, direct gaze")

    # ── BLOCO: Qualidade / Técnico ────────────────────────────────
    quality_block = "photorealistic 8K, sharp focus on eyes, high contrast, professional lighting"
    if energy in ("explosive", "high"):
        quality_block += ", punchy colors, deep blacks"
    elif energy == "premium":
        quality_block += ", refined tones, subtle highlights"

    # ── ELEMENTO ALLOCATION ────────────────────────────────────────
    alloc = params.get("element_allocation", {})
    alloc_rule = alloc.get("rule", "")
    avoid = alloc.get("avoid", [])

    # ── NEGATIVES ────────────────────────────────────────────────
    negative_base = (
        "white background, bright background, flat lighting, "
        "cartoon, anime, painting, illustration, "
        "watermark, text overlay, logo, border, "
        "low quality, blurry, overexposed, "
        "ugly, deformed, bad anatomy, extra limbs"
    )
    if neg_palette_block:
        negative_base += f", {neg_palette_block}"
    if energy in ("explosive", "high"):
        negative_base += ", smiling broadly, casual expression, weak expression"
    if fmt == "youtube_thumb":
        negative_base += ", environmental context, full body shot, multiple subjects"
    for a in avoid:
        negative_base += f", {a.replace('-', ' ')}"

    # ── MONTAGEM FINAL ────────────────────────────────────────────
    positive_parts = [
        base,
        composition_block,
        lighting_block,
        expression_block,
        quality_block,
    ]
    positive_prompt = ",\n".join([p for p in positive_parts if p])

    return {
        "positive": positive_prompt,
        "negative": negative_base,
        "allocation_note": alloc_rule,
    }


def print_analysis(parsed: dict, prompts: dict):
    """Exibe o resultado da análise de forma legível."""
    print("\n" + "=" * 60)
    print("  FACE FORGE — STYLE INTENT ANALYSIS")
    print("=" * 60)
    print(f"\n> Input: \"{parsed['raw_input']}\"")
    print("\n[DETECTED]")
    for k, v in parsed["detected"].items():
        if v:
            print(f"  {k:20s}: {v}")

    print(f"\n[PARAMETERS]")
    print(f"  {'catalog':20s}: {parsed['catalog'] or '(none — criacao original)'}")
    print(f"  {'format':20s}: {parsed['format']}")
    print(f"  {'composition':20s}: {parsed['composition_template']}")
    print(f"  {'creative_freedom':20s}: {parsed['creative_freedom']:.0%}")

    cf = parsed["creative_freedom"]
    mode_label = (
        "EXATO (clona estilo)" if cf < 0.2 else
        "TEMPLATE (estrutura do catalog, estilo livre)" if cf < 0.5 else
        "REMIX (mistura criativamente)" if cf < 0.8 else
        "ORIGINAL (criacao do zero)"
    )
    print(f"  {'creative_mode':20s}: {mode_label}")

    can_override = parsed["params"].get("can_override", [])
    if can_override and cf > 0.2:
        print("\n[LIBRE PARA MUDAR]")
        for item in can_override[:4]:
            print(f"  * {item}")

    structural = parsed["params"].get("structural_rules", [])
    if structural and parsed["catalog"]:
        print(f"\n[ESTRUTURA PRESERVADA DO CATALOG '{parsed['catalog']}']")
        for rule in structural[:3]:
            print(f"  ~ {rule}")

    alloc = parsed["params"].get("element_allocation", {})
    if alloc:
        print(f"\n[ELEMENTOS POR FORMATO '{parsed['format']}']")
        print(f"  Max elementos  : {alloc.get('max_elements', '?')}")
        print(f"  Obrigatorios   : {', '.join(alloc.get('required', []))}")
        opt = alloc.get('optional', [])
        if opt:
            print(f"  Opcionais      : {', '.join(opt[:3])}")
        rule = alloc.get('rule', '')
        if rule:
            print(f"  Regra          : {rule}")

    print(f"\n{'-'*60}")
    print(f"POSITIVE PROMPT ({len(prompts['positive'])} chars):")
    print(f"  {prompts['positive'][:300]}{'...' if len(prompts['positive']) > 300 else ''}")
    print(f"\nNEGATIVE PROMPT ({len(prompts['negative'])} chars):")
    print(f"  {prompts['negative'][:200]}{'...' if len(prompts['negative']) > 200 else ''}")

    if parsed["warnings"]:
        print("\n[WARNINGS]")
        for w in parsed["warnings"]:
            print(f"  ! {w}")

    print("=" * 60)


def main():
    parser = argparse.ArgumentParser(
        description="Face Forge — Style Intent Parser",
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog="""
EXEMPLOS:
  # Analisa intent (sem gerar)
  python style_intent_parser.py "tons agressivos design futurista capa youtube"
  python style_intent_parser.py "fogo intenso epico capa curso 9:16"
  python style_intent_parser.py "premium dark thriller story"
  python style_intent_parser.py "cria do zero algo minimalista moderno"
        """
    )

    parser.add_argument("intent", type=str, help="Descricao do estilo em linguagem natural")
    parser.add_argument("--generate", action="store_true",
                        help="Gera no ComfyUI local; precisa de comfyui_bridge.py, que nao acompanha este squad")
    parser.add_argument("--face", type=str, help="Foto de referencia facial (.png/.jpg)")
    parser.add_argument("--json", action="store_true", help="Output em JSON (para pipelines)")
    parser.add_argument("--comfyui-host", type=str, default="http://127.0.0.1:8188")

    args = parser.parse_args()

    intent_map = load_intent_map()
    parsed = parse_intent(args.intent, intent_map)
    prompts = build_creative_prompt(parsed, intent_map)

    if args.json:
        output = {**parsed, "prompts": prompts}
        print(json.dumps(output, ensure_ascii=False, indent=2))
        return

    print_analysis(parsed, prompts)

    if args.generate:
        # Chamar comfyui_bridge.py com os prompts gerados
        bridge_path = Path(__file__).parent / "comfyui_bridge.py"
        if not bridge_path.exists():
            sys.exit("\ncomfyui_bridge.py nao acompanha este squad. Leve o prompt acima para *generate-cover, *generate-thumbnail ou *generate-portrait.")
        workflow = parsed["params"].get("workflow", "instantid_sdxl")

        import subprocess
        cmd = [
            sys.executable, str(bridge_path),
            "--comfyui-host", args.comfyui_host,
            "--builtin-workflow", workflow,
        ]
        if parsed["catalog"]:
            cmd += ["--catalog", parsed["catalog"]]
        if args.face:
            cmd += ["--face", args.face]

        # Passar prompts via arquivo temp
        import tempfile
        # Para integração completa, criar um catalog temporário em memória
        # ou passar prompts diretamente (requer extensão do bridge)
        print(f"\n[GERANDO...] Dispatching para comfyui_bridge.py")
        print(f"  Workflow   : {workflow}")
        print(f"  Catalog    : {parsed['catalog'] or '(custom)'}")
        if args.face:
            print(f"  Face       : {args.face}")

        # Por ora: dry-run para mostrar o comando
        cmd += ["--dry-run"]
        subprocess.run(cmd)


if __name__ == "__main__":
    main()
