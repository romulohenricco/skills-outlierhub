# Changelog

## [1.1.0] - 2026-12-16

### Changed
- All video tiers now run on fal.ai: Google shut down the Veo 3.1 preview of the Gemini API, and the Wan FLF2V and Pika v2.2 pages return 404
- Budget tier: Kling 2.5 Turbo Pro. Fallback tier: Wan 2.5 with crossfade
- Kling O1 parameters renamed to `start_image_url` and `end_image_url`; prices updated

## [1.0.0] - 2026-03-23

### Added
- video-loops squad created
- 4 agents: loop-chief, loop-designer, loop-generator, loop-processor
- 8 tasks covering the full pipeline
- 2 workflows: single-loop, batch-loops
- 3 bash scripts: loop-process, web-optimize, generate-poster
- 3 checklists: brief-completeness, video-quality-gate, prompt-quality
- 2 templates: loop-brief-tmpl, loop-output-tmpl
- Support for 4 tiers: Premium (Veo 3.1), Standard (Kling O1), Budget (Wan FLF2V), Fallback (Pika v2.2)
- First-last-frame technique for seamless loops
- 8 pre-configured prompt styles (particles, water, smoke, cityscape, abstract, nature, tech, nebula)
- Tier auto-selection based on page_type
- QA gate with 10 automated checks
- Batch pipeline with consolidated report
