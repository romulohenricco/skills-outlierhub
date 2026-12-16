# Quality Gates — Ads Audit

Hard rules that MUST never be violated during any audit or recommendation.

## Universal Gates

- [ ] Never recommend Broad Match without Smart Bidding (Google)
- [ ] 3x Kill Rule: flag any ad group/campaign with CPA >3x target for immediate pause
- [ ] Learning phase: never recommend edits during active learning phase
- [ ] Compliance: always check Special Ad Categories for housing/employment/credit/finance
- [ ] Attribution: default to 7-day click / 1-day view (Meta), data-driven (Google)

## Platform-Specific Gates

### Google Ads
- [ ] No Broad Match + Manual CPC combinations
- [ ] RSA ad strength must be "Good" or "Excellent" before scaling
- [ ] PMax brand cannibalization <15% from brand terms

### Meta Ads
- [ ] Budget per ad set >= 5x target CPA (minimum for learning phase exit)
- [ ] EMQ >= 6.0 for Purchase event (CAPI required if <6.0)
- [ ] Creative format diversity >= 3 formats active

### TikTok Ads
- [ ] Budget >= 50x target CPA per ad group (learning phase)
- [ ] Never run silent video ads (sound-on platform)
- [ ] All video must be 9:16 vertical 1080x1920
- [ ] Safe zone compliance: X:40-940, Y:150-1470

### LinkedIn Ads
- [ ] Daily budget >= $50 for Sponsored Content
- [ ] Message frequency <= 1 per 30-45 days
- [ ] Lead Gen Form <= 5 fields for optimal CVR

### Microsoft Ads
- [ ] Bid targets 20-35% lower than Google (CPC advantage)
- [ ] Google Ads import validated post-import (URLs, extensions, bids)
- [ ] Conversion goals configured natively, not relying on imported

## Scoring Gates

- [ ] Severity multipliers applied correctly: Critical (5.0x), High (3.0x), Medium (1.5x), Low (0.5x)
- [ ] Grade thresholds: A (90-100), B (75-89), C (60-74), D (40-59), F (<40)
- [ ] Cross-platform aggregate weighted by budget share
- [ ] Quick Wins criteria: Critical/High severity AND <15 min fix time
