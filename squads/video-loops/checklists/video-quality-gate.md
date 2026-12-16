# Video Quality Gate Checklist

> Used by: `tasks/qa-gate.md` (loop-chief)
> Validates that the final video loop meets all quality criteria for production.

## Required Checks

- [ ] Seamless loop (hash match first/last frame OR crossfade applied)
- [ ] MP4 < 2MB
- [ ] WebM < 1.5MB
- [ ] Duration 5-8 seconds
- [ ] No audio (ffprobe confirms 0 audio streams)
- [ ] Resolution 1080p or 720p
- [ ] 24fps
- [ ] Pixel format yuv420p
- [ ] Faststart enabled (moov atom at the beginning)
- [ ] Poster JPG generated

## Verification Commands

```bash
# Duration and format
ffprobe -v error -show_entries format=duration -of csv=p=0 loop-final.mp4

# Audio streams (should return empty)
ffprobe -v error -select_streams a -show_entries stream=codec_type -of csv=p=0 loop-final.mp4

# Resolution, fps, pixel format
ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate,pix_fmt -of csv=p=0 loop-final.mp4

# File size
stat -f%z loop-final.mp4  # macOS
stat -c%s loop-final.mp4  # Linux

# Faststart (moov atom before mdat)
ffprobe -v trace loop-final.mp4 2>&1 | grep -E "moov|mdat" | head -2

# Hash comparison first/last frame
ffmpeg -i loop-final.mp4 -vf "select=eq(n\,0)" -frames:v 1 first.png 2>/dev/null
ffmpeg -i loop-final.mp4 -vf "select=eq(n\,$(ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 loop-final.mp4 | tr -d ' ')-1)" -frames:v 1 last.png 2>/dev/null
md5 first.png last.png
```

## Verdict

- **PASS:** All 10 checks approved
- **FAIL:** Any check failed. Report which ones failed in qa-report.json
