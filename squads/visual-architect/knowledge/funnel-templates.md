# Funnel Templates Reference

**Knowledge ID:** `funnel-templates`
**Version:** 1.0.0
**Last Updated:** 2026-03-28
**Used By:** funnel-mapper, visual-chief

---

## Standard B2B High-Ticket Funnel

### Stages

| # | Stage | Typical Elements | Key Metrics | Typical Roles |
|---|-------|-----------------|-------------|---------------|
| 1 | Awareness | Paid Ads, Content, Referral, Outbound | Impressions, CTR, CPC, CPM | Media Buyer, Content Creator |
| 2 | Capture | Landing Page, Lead Magnet, Form, Chatbot | Visitors, Opt-in Rate, CPL | Copywriter, Designer |
| 3 | Qualification | Application Form, SDR Call, Scoring | Applications, Qualification Rate, Show Rate | SDR, Ops |
| 4 | Conversion | Discovery Call, Demo, Proposal, Close | Calls Booked, Show Rate, Close Rate, Revenue | Closer, Sales Manager |
| 5 | Delivery | Onboarding, Kickoff, Implementation | Activation Rate, Time to Value | CS, Ops |
| 6 | Expansion | Upsell, Cross-sell, Referral, Renewal | Expansion Rate, NPS, LTV, Churn Rate | CS, Account Manager |

### Typical Conversion Benchmarks (B2B High-Ticket)

| Transition | Benchmark Range | Notes |
|------------|----------------|-------|
| Impression to Click (CTR) | 1-3% | Varies by platform and creative |
| Click to Opt-in | 20-40% | Landing page quality dependent |
| Opt-in to Application | 30-60% | Application friction matters |
| Application to Qualified | 40-70% | ICP alignment |
| Qualified to Show (SDR) | 60-85% | Confirmation sequence matters |
| Show to Close | 15-30% | Closer skill and offer fit |
| Client to Renewal (90d) | 70-90% | Delivery quality |
| Client to Referral | 10-30% | NPS dependent |

### Bifurcation Points

| Decision Point | Positive Path | Negative Path |
|----------------|---------------|---------------|
| Qualification | Qualified (proceed to SDR) | Disqualified (nurture sequence) |
| Close Attempt | Closed (proceed to delivery) | Not Closed (follow-up sequence) |
| 90-Day Review | Renewed (proceed to expansion) | At-Risk (retention intervention) |

---

## SaaS Free Trial Funnel

### Stages

| # | Stage | Typical Elements | Key Metrics |
|---|-------|-----------------|-------------|
| 1 | Awareness | Content Marketing, SEO, PPC, PR | Traffic, CTR |
| 2 | Signup | Free Trial Form, Freemium Tier | Signup Rate, CAC |
| 3 | Activation | Onboarding Flow, First Value Moment | Activation Rate, Time to First Value |
| 4 | Engagement | Feature Usage, Email Nurture | DAU/MAU, Feature Adoption |
| 5 | Conversion | Upgrade Prompt, Paywall, Sales Touch | Trial-to-Paid Rate, ARPU |
| 6 | Retention | Customer Success, Feature Updates | Churn Rate, NRR |

---

## Agency Lead Gen Funnel

### Stages

| # | Stage | Typical Elements | Key Metrics |
|---|-------|-----------------|-------------|
| 1 | Outreach | Cold Email, LinkedIn, Ads | Response Rate, CPL |
| 2 | Booking | Calendly Link, SDR Follow-up | Book Rate, Show Rate |
| 3 | Discovery | Discovery Call (30-45 min) | Qualification Rate |
| 4 | Proposal | Custom Proposal, Case Study | Proposal Acceptance Rate |
| 5 | Close | Negotiation, Contract | Close Rate, ACV |
| 6 | Delivery | Onboarding, Monthly Reports | Retention Rate, NPS |

---

## Revenue Calculation Template

Given:
- Total impressions: I
- CTR: c
- Opt-in rate: o
- Qualification rate: q
- Show rate: s
- Close rate: r
- Ticket price: T
- CPC: P

Formulas:
```
Clicks = I x c
Leads = Clicks x o
Qualified = Leads x q
Shows = Qualified x s
Closes = Shows x r

Ad Spend = Clicks x P
Revenue = Closes x T
CPL = Ad Spend / Leads
CAC = Ad Spend / Closes
ROAS = Revenue / Ad Spend
LTV (1-year, 80% retention) = T x (1 / (1 - 0.80)) = T x 5
LTV:CAC Ratio = LTV / CAC
```

### Example Calculation

```
10,000 impressions x 2% CTR = 200 clicks
200 clicks x 35% opt-in = 70 leads
70 leads x 60% qualified = 42 qualified
42 qualified x 80% show = 34 shows
34 shows x 25% close = 8 clients

CPC: R$2.50 -> Ad Spend: 200 x R$2.50 = R$500
Ticket: R$12,000 -> Revenue: 8 x R$12,000 = R$96,000
CPL: R$500 / 70 = R$7.14
CAC: R$500 / 8 = R$62.50
ROAS: R$96,000 / R$500 = 192x
```
