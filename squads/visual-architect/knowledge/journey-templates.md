# Journey Map Templates Reference

**Knowledge ID:** `journey-templates`
**Version:** 1.0.0
**Last Updated:** 2026-03-28
**Used By:** journey-designer, visual-chief

---

## Standard B2B Customer Journey

### Phases and Dimensions

| Phase | Duration | Actions | Touchpoints | Channels | Typical Emotion |
|-------|----------|---------|-------------|----------|-----------------|
| Awareness | Days 1-7 | Sees ad, clicks, reads content | Facebook Ad, Google Ad, Blog Post, Podcast | Social Media, Search, Content | Curious |
| Consideration | Days 7-21 | Downloads lead magnet, reads emails, watches case studies | Landing Page, Email Sequence, Case Study Page, Webinar | Website, Email, Video | Skeptical to Interested |
| Decision | Days 21-35 | Fills application, attends SDR call, attends closer call | Application Form, SDR Call, Closer Call, Proposal Doc | Website, Phone, Email | Anxious to Hopeful |
| Onboarding | Days 35-49 | Signs contract, completes setup, first session | Contract Signing, Onboarding Email, Setup Wizard, Kickoff Call | Email, App, Phone | Confused to Confident |
| Retention | Days 49-90 | Uses product daily, attends check-ins, sees results | Dashboard, Check-in Call, Report Email, Community | App, Phone, Email, Community | Productive to Satisfied |
| Expansion | Days 90+ | Receives upsell offer, refers others, renews | Renewal Email, Upsell Call, Referral Program, NPS Survey | Email, Phone, App | Loyal or At-Risk |

---

## Emotional Curve Template

### Standard B2B High-Ticket Emotional Curve

```
Emotion Level
    ^
  5 |     *                              *****
  4 |    * *              **            *     *
  3 |   *   *            *  *          *       *****
  2 |  *     *          *    *        *
  1 | *       **       *      *      *
  0 |          **     *        *    *
 -1 |            *   *          *  *
 -2 |             * *            **
 -3 |              *
    +--+------+------+------+------+------+-------> Phase
       Aware  Consid  Decis  Onboard Retain Expand
```

### Common Emotional Patterns

| Pattern Name | Description | Where the Dip Happens |
|-------------|-------------|----------------------|
| The Onboarding Valley | Excitement drops during setup complexity | Between Decision and Retention |
| The Buyer's Remorse | Brief anxiety immediately after purchase | Start of Onboarding |
| The First Win Peak | Sharp positive spike when customer sees first result | Mid-Retention |
| The Renewal Anxiety | Slight dip before renewal decision | End of Retention |

---

## Pain Points Template

### Common Pain Points by Phase

| Phase | Pain Point | Impact | Opportunity |
|-------|-----------|--------|-------------|
| Awareness | Ad fatigue, banner blindness | Low CTR | Test new creative formats |
| Consideration | Information overload, no clear differentiator | Drop-off before application | Simplify messaging, add comparison table |
| Decision | Long application form, no immediate callback | Application abandonment | Reduce form fields, add instant scheduling |
| Onboarding | Complex setup, no clear first step | Delayed activation | Add setup wizard, simplify first action |
| Retention | No visible progress metrics | Churn risk | Add dashboard with progress indicators |
| Expansion | Upsell feels pushy, unclear additional value | Missed expansion revenue | Frame upsell as natural next step with case study |

---

## Moments of Truth

### Definition

Moments of truth are the 2-3 make-or-break interactions where the customer forms a lasting impression. Getting these right disproportionately affects retention and referrals.

### Common Moments of Truth (B2B High-Ticket)

| Moment | Phase | Why It Matters | How to Win |
|--------|-------|---------------|------------|
| **First Call** | Decision | First human interaction sets expectation for entire relationship | Preparation, active listening, personalized insight |
| **First Result** | Retention | Proof that the purchase was worth it | Accelerate time-to-first-value, celebrate the win |
| **First Problem** | Retention | How you handle the issue defines trust | Fast response, transparent communication, over-deliver on fix |

---

## Swim Lane Layout Specification

### Row Structure (Top to Bottom)

| Row | Content | Visual Element | Height |
|-----|---------|----------------|--------|
| 1 | Phase Headers | Colored rectangles with phase names | 60px |
| 2 | Actions | Text labels per phase | 40px |
| 3 | Touchpoints | Rounded rectangles with touchpoint names | 60px |
| 4 | Channels | Icon or text indicator per touchpoint | 30px |
| 5 | Emotional Curve | Line chart overlay with color coding | 80px |
| 6 | Pain Points | Red-highlighted annotations | 40px |
| 7 | Opportunities | Green-highlighted annotations | 40px |

### Column Structure (Left to Right)

Each phase gets one column. Column width: 200-300px depending on content density.

Phase dividers: vertical dashed lines between columns.

### Color Coding

| Element | Color |
|---------|-------|
| Phase headers | `#4a9eed` stroke, `#a5d8ff` fill |
| Positive emotion markers | `#22c55e` |
| Negative emotion markers | `#ef4444` |
| Neutral emotion markers | `#f59e0b` |
| Pain point annotations | `#ef4444` stroke, `#ffc9c9` fill |
| Opportunity annotations | `#22c55e` stroke, `#b2f2bb` fill |
| Touchpoint boxes | `#4a9eed` stroke, transparent fill |
| Moment of truth markers | `#f59e0b` stroke, `#ffd8a8` fill (star or badge shape) |
