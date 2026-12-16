#!/bin/bash
# web-optimize.sh
# Optimizes video for use as website background.
# Respects data/optimization-rules.yaml:
#   - NEVER downscale resolution (4K Retina matters)
#   - CRF 26 preset slow (sweet spot)
#   - Do not re-encode AV1 (already efficient)
#   - Two limits: <5MB web, <50MB repo
#
# Usage: ./web-optimize.sh input.mp4 [crf_h264] [crf_vp9]
# Output: web-{input}.mp4, web-{input}.webm (or copy if AV1)

set -euo pipefail

INPUT="${1:?Usage: $0 input.mp4 [crf_h264] [crf_vp9]}"
CRF_H264="${2:-26}"
CRF_VP9="${3:-33}"

BASENAME=$(basename "${INPUT%.*}")
OUTPUT_MP4="web-${BASENAME}.mp4"
OUTPUT_WEBM="web-${BASENAME}.webm"

if [ ! -f "$INPUT" ]; then
  echo "ERROR: File not found: $INPUT"
  exit 1
fi

# Detect original codec
CODEC=$(ffprobe -v error -select_streams v:0 -show_entries stream=codec_name -of csv=p=0 "$INPUT")
RESOLUTION=$(ffprobe -v error -select_streams v:0 -show_entries stream=height -of csv=p=0 "$INPUT")
FILE_KB=$(du -k "$INPUT" | cut -f1)

echo "File: $INPUT"
echo "Codec: $CODEC | Resolution: ${RESOLUTION}p | Size: $(du -h "$INPUT" | cut -f1)"

# Rule: do not re-encode AV1 if size is acceptable
if [ "$CODEC" = "av1" ] && [ "$FILE_KB" -lt 51200 ]; then
  echo "AV1 detected and < 50MB. Copying without re-encode (AV1 is already efficient)."
  # Only remove audio if present
  AUDIO_STREAMS=$(ffprobe -v error -select_streams a -show_entries stream=index -of csv=p=0 "$INPUT" | wc -l)
  if [ "$AUDIO_STREAMS" -gt 0 ]; then
    ffmpeg -y -i "$INPUT" -an -c:v copy -movflags +faststart "$OUTPUT_MP4" 2>/dev/null
  else
    cp "$INPUT" "$OUTPUT_MP4"
  fi
  echo "MP4: $OUTPUT_MP4 ($(du -h "$OUTPUT_MP4" | cut -f1)) [AV1 preserved]"
  echo "WebM: SKIP (AV1 is already more efficient than VP9)"
  exit 0
fi

# H.264 (MP4) - NO scale, keeps original resolution
echo "Generating MP4 (H.264, CRF $CRF_H264, preset slow)..."
ffmpeg -y -i "$INPUT" \
  -an \
  -c:v libx264 \
  -preset slow \
  -crf "$CRF_H264" \
  -profile:v main \
  -pix_fmt yuv420p \
  -movflags +faststart \
  -r 24 \
  "$OUTPUT_MP4" 2>/dev/null

# VP9 (WebM) - NO scale, keeps original resolution
echo "Generating WebM (VP9, CRF $CRF_VP9)..."
ffmpeg -y -i "$INPUT" \
  -an \
  -c:v libvpx-vp9 \
  -crf "$CRF_VP9" \
  -b:v 0 \
  -pix_fmt yuv420p \
  -r 24 \
  -row-mt 1 \
  "$OUTPUT_WEBM" 2>/dev/null

MP4_SIZE=$(du -h "$OUTPUT_MP4" | cut -f1)
WEBM_SIZE=$(du -h "$OUTPUT_WEBM" | cut -f1)
MP4_KB=$(du -k "$OUTPUT_MP4" | cut -f1)

echo ""
echo "MP4:  $OUTPUT_MP4 ($MP4_SIZE)"
echo "WebM: $OUTPUT_WEBM ($WEBM_SIZE)"

# Validations
if [ "$MP4_KB" -gt 51200 ]; then
  echo "ERROR: MP4 > 50MB ($MP4_SIZE). GitHub will warn. Increase CRF or reduce duration."
  exit 1
elif [ "$MP4_KB" -gt 5120 ]; then
  echo "WARNING: MP4 > 5MB ($MP4_SIZE). Functional but heavy for web. Consider higher CRF."
fi
