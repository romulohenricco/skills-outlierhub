# Audit Scoring Checklist

Validates that audit scoring follows the weighted algorithm correctly.

## Per-Platform Scoring

- [ ] All applicable checks evaluated as PASS, WARNING, or FAIL
- [ ] Category weights applied per platform:
  - Google: Conversion 25%, Waste 20%, Structure 15%, Keywords 15%, Ads 15%, Settings 10%
  - Meta: Pixel/CAPI 30%, Creative 30%, Structure 20%, Audience 20%
  - LinkedIn: Tech 25%, Audience 25%, Creative 20%, Lead Gen 15%, Budget 15%
  - TikTok: Creative 30%, Tech 25%, Bidding 20%, Structure 15%, Performance 10%
  - Microsoft: Tech 25%, Syndication 20%, Structure 20%, Creative 20%, Settings 15%
  - Apple: Structure 25%, Bids 20%, Creative Sets 15%, MMP 15%, Budget 10%, TAP 10%, KPI 5%

## Severity Multipliers

- [ ] Critical checks weighted at 5.0x
- [ ] High checks weighted at 3.0x
- [ ] Medium checks weighted at 1.5x
- [ ] Low checks weighted at 0.5x

## Aggregate Score

- [ ] Cross-platform aggregate = Sum(Platform_Score x Platform_Budget_Share)
- [ ] Budget share calculated from user-provided spend data
- [ ] Grade assigned from aggregate score

## Output Validation

- [ ] Health Score displayed per platform with visual bar
- [ ] Category breakdown included
- [ ] Quick Wins section generated (Critical/High + <15 min fix)
- [ ] Action plan sorted by priority (Critical > High > Medium > Low)
- [ ] Output files generated: REPORT.md, ACTION-PLAN.md, QUICK-WINS.md
