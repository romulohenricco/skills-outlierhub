#!/bin/bash
# generate-poster.sh
# Extracts frame 0 as JPG for poster/mobile fallback.
# Usage: ./generate-poster.sh input.mp4 [quality]
# Output: poster-{input}.jpg

set -euo pipefail

INPUT="${1:?Usage: $0 input.mp4 [quality]}"
QUALITY="${2:-2}"

BASENAME=$(basename "${INPUT%.*}")
OUTPUT="poster-${BASENAME}.jpg"

if [ ! -f "$INPUT" ]; then
  echo "ERROR: File not found: $INPUT"
  exit 1
fi

ffmpeg -y -i "$INPUT" -ss 00:00:00 -frames:v 1 -q:v "$QUALITY" "$OUTPUT" 2>/dev/null

echo "Poster: $OUTPUT ($(du -h "$OUTPUT" | cut -f1))"
