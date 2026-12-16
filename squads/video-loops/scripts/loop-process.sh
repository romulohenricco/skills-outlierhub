#!/bin/bash
# loop-process.sh
# Checks if video is a native seamless loop (hash first/last frame).
# Respects data/optimization-rules.yaml:
#   - Perfect loop = ZERO friction
#   - NEVER use ping-pong
#   - If not natively seamless, keep full video (do not hack)
#
# Usage: ./loop-process.sh input.mp4
# Output: loop-{input}.mp4 (copy if seamless, or original without hack)

set -euo pipefail

INPUT="${1:?Usage: $0 input.mp4}"
OUTPUT="loop-$(basename "$INPUT")"

if [ ! -f "$INPUT" ]; then
  echo "ERROR: File not found: $INPUT"
  exit 1
fi

DURATION=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$INPUT")
TOTAL_FRAMES=$(ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 "$INPUT")
LAST_FRAME=$((TOTAL_FRAMES - 1))

echo "File: $INPUT"
echo "Duration: ${DURATION}s | Frames: $TOTAL_FRAMES"

# Extract hash of first and last frame
FIRST_HASH=$(ffmpeg -i "$INPUT" -vf "select=eq(n\,0)" -vframes 1 -f image2pipe -vcodec png - 2>/dev/null | md5 -q 2>/dev/null || ffmpeg -i "$INPUT" -vf "select=eq(n\,0)" -vframes 1 -f image2pipe -vcodec png - 2>/dev/null | md5sum | cut -d' ' -f1)
LAST_HASH=$(ffmpeg -i "$INPUT" -vf "select=eq(n\,$LAST_FRAME)" -vframes 1 -f image2pipe -vcodec png - 2>/dev/null | md5 -q 2>/dev/null || ffmpeg -i "$INPUT" -vf "select=eq(n\,$LAST_FRAME)" -vframes 1 -f image2pipe -vcodec png - 2>/dev/null | md5sum | cut -d' ' -f1)

echo "First frame hash: $FIRST_HASH"
echo "Last frame hash:  $LAST_HASH"

if [ "$FIRST_HASH" = "$LAST_HASH" ]; then
  echo "SEAMLESS: Identical frames. Native perfect loop."
  echo "VERDICT: PASS"
  cp "$INPUT" "$OUTPUT"
else
  echo "NOT SEAMLESS: Frames differ."
  echo "RULE: Do not hack loop (crossfade/ping-pong are perceptible)."
  echo "ACTION: Keeping full video. Consider regenerating with first-last-frame."
  echo "VERDICT: WARN_NOT_SEAMLESS"
  cp "$INPUT" "$OUTPUT"
fi

echo "Output: $OUTPUT ($(du -h "$OUTPUT" | cut -f1))"
