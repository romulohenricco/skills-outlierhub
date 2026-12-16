# Diagnose Pitch Deck

## Task Anatomy

```yaml
task_name: "Diagnose Pitch Deck"
status: pending
responsible_executor: "pitch-chief → specialist agents"
execution_type: Agent
input:
  - existing_deck: "Path to existing pitch deck or slide content"
  - pitch_type: "investor | sales | demo_day | board | one_pager"
  - specific_concerns: "What the user wants to improve (optional)"
output:
  - diagnosis_report: "Multi-expert analysis with scores per dimension"
  - improvement_plan: "Prioritized list of fixes"
  - rewrite_suggestions: "Specific slide-by-slide recommendations"
action_items:
  - "Step 1: Intake existing deck"
  - "Step 2: Run multi-expert analysis"
  - "Step 3: Generate diagnosis report"
  - "Step 4: Create improvement plan"
acceptance_criteria:
  - "Each dimension scored 0-10"
  - "Top 3 critical issues identified"
  - "Specific fix for each issue"
  - "Before/after comparison for key slides"
```

## Execution Flow

### Step 1: Intake
**Executor:** pitch-chief

1. Receive deck content (slides, text, or description)
2. Identify pitch type and intended audience
3. Note user's specific concerns

### Step 2: Multi-Expert Analysis
**Executor:** All specialists (parallel where possible)

Each agent evaluates from their perspective:

| Agent | Evaluates | Key Questions |
|-------|----------|---------------|
| osterwalder | Business Model Clarity | Is the BMC clear? VPC fit evident? |
| kawasaki | Structure & Constraints | Follows 10/20/30? Each slide necessary? |
| raskin | Narrative Flow | Is there a shift? Promised land? Evidence? |
| cooley | Investor Readiness | Red flags? Metrics credible? Ask structured? |
| gallo | Delivery Potential | Has a headline? Jaw-dropper? Story? |
| reynolds | Visual Quality | Signal-to-noise? Whitespace? One idea/slide? |
| sequoia-deck | Template Compliance | Matches standard format? Missing sections? |

### Step 3: Diagnosis Report

```
PITCH DECK DIAGNOSIS REPORT
============================
Deck: {company_name}
Type: {pitch_type}
Date: {date}

SCORES BY DIMENSION:
| Dimension          | Score | Status    |
|--------------------|-------|-----------|
| Business Clarity   | X/10  | PASS/FAIL |
| Structure          | X/10  | PASS/FAIL |
| Narrative          | X/10  | PASS/FAIL |
| Investor Readiness | X/10  | PASS/FAIL |
| Delivery Potential | X/10  | PASS/FAIL |
| Visual Quality     | X/10  | PASS/FAIL |
| Template Match     | X/10  | PASS/FAIL |
|--------------------|-------|-----------|
| OVERALL            | X/10  | VERDICT   |

CRITICAL ISSUES (Top 3):
1. {issue} — {fix}
2. {issue} — {fix}
3. {issue} — {fix}

SLIDE-BY-SLIDE ANALYSIS:
[Per-slide scoring and recommendations]
```

### Step 4: Improvement Plan

Prioritized by impact:
1. **Critical** (score < 5): Must fix before pitching
2. **Important** (score 5-7): Should fix for best results
3. **Nice-to-have** (score 7-9): Polish items

## Veto Conditions

- Do NOT diagnose without seeing actual deck content
- Do NOT score without running all 7 expert perspectives
- Do NOT skip the improvement plan
