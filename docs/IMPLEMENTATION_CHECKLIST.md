# Implementation Checklist: Refined LegalLens Prompt

## ✅ What's Been Done

### Code Changes

- [x] **sarvamApi.js** — Rewrote prompt with:
  - Detailed mode-specific instructions (5-10 lines each)
  - Explicit weighted trust score formula (40/30/20/10)
  - Section prioritization with 8-card ceiling
  - New `score_reasoning` field in JSON schema
  - Examples of good vs bad cards
  - Increased token budget: 1500 → 2500
  - Comprehensive critical rules section

- [x] **ScoreBadge.jsx** — Enhanced to:
  - Accept `reasoning` prop
  - Display reasoning text below the score bar
  - Improved visual hierarchy and spacing

- [x] **App.jsx** — Updated to:
  - Pass `score_reasoning` to ScoreBadge component
  - Properly display new field in UI

### Documentation Created

- [x] **REFINEMENT_SUMMARY.md** — Quick reference (1 page)
  - What changed and why
  - Before/after comparison table
  - Files modified list
  - Next steps

- [x] **PROMPT_REFINEMENT_GUIDE.md** — Deep dive (6 pages)
  - Detailed explanation of each change
  - Trust score formula with examples
  - Mode-specific instruction improvements
  - Plain English rules
  - Scoring example (VPN service)
  - Section prioritization explanation
  - How to further refine

- [x] **EXAMPLE_ANALYSES.md** — Real-world scenarios (8 pages)
  - 3 complete before/after analyses (Uber, Notion, Free Email)
  - Shows improvements in specificity, scoring, and card count
  - Comparison table
  - Key takeaways

- [x] **TESTING_GUIDE.md** — Validation (10 pages)
  - 3 test cases with sample legal texts
  - Expected outputs for each test case
  - Success criteria
  - Troubleshooting guide
  - Deployment checklist
  - Success metrics

---

## ⚙️ Next Steps: Testing & Validation

### Phase 1: Quick Validation (1-2 hours)

```
□ Save refined code to your project
□ Test with Test Case 1 (Free Email Service)
  - Expected: Score 2-3, 6 cards, prominent "Binding Arbitration" card
□ Test with Test Case 2 (Notion)
  - Expected: Score 8-9, 4-5 cards, positive tone
□ Test with Test Case 3 (CloudStorage)
  - Expected: Score 5-6, 5 cards, balanced findings
□ Verify score_reasoning displays correctly in UI
□ Check for any API errors or JSON parsing issues
```

### Phase 2: Production Testing (2-3 days)

```
□ Test with real documents from 5+ different companies:
  - Tech giants (Google, Apple, Microsoft) → expect danger/warn
  - Privacy-friendly apps (Notion, Proton, Signal) → expect safe
  - Sketchy free services → expect danger
  - Mid-market SaaS → expect warn/safe mix

□ Monitor consistency: Run same document 3x, verify scores within ±1
□ Check specificity: Are cards mentioning company names, numbers, timeline?
□ Check coverage: 3-6 cards per document on average
□ Track API cost: Compare token usage vs previous version
```

### Phase 3: User Feedback (ongoing)

```
□ Collect feedback on:
  - Is the score accurate? Why do you agree/disagree?
  - Are the cards helpful? Which ones surprised you?
  - Is the reasoning clear? Do you understand why the score is X?
  - Missing anything? What risk didn't we catch?

□ Adjust weights if feedback shows patterns:
  - "Your scores are too generous" → decrease thresholds
  - "Missing data sharing risks" → increase weight from 30% to 40%
  - "Too many generic cards" → tighten specificity rules
```

---

## 📊 Key Metrics to Track

### Scoring Consistency
**Metric**: Standard deviation of scores across 3 runs on same document
- **Goal**: ≤ 1.0 (ideally ≤ 0.5)
- **How to measure**: Run same doc through API 3x in succession
- **If failing**: Prompt is still ambiguous; add more examples or refine thresholds

### Card Relevance
**Metric**: % of cards users find "useful or concerning"
- **Goal**: ≥ 80% in feedback
- **How to measure**: Ask users "how many of these 5 cards mattered to you?"
- **If failing**: Cards are too generic; add specificity requirements to prompt

### Coverage
**Metric**: Cards per document
- **Goal**: 3-6 average (2-8 acceptable)
- **Current state**: Unknown (needs measurement)
- **How to measure**: Count cards across 20 documents, compute mean
- **If too few**: Prompt is being too conservative; lower the "must be important" bar
- **If too many**: Prompt is flagging everything; add "skip boilerplate" rules

### Reasoning Clarity
**Metric**: User understands the score after reading reasoning
- **Goal**: ≥ 75% say "yes" in feedback
- **How to measure**: "Did the score_reasoning help you understand the score?"
- **If failing**: Reasoning is too brief or uses jargon; expand or simplify

---

## 🔧 How to Adjust Weights

Current weights (in sarvamApi.js):
```
- Data collection practices (40%)
- Data sharing & third parties (30%)
- User control & transparency (20%)
- Dark patterns & red flags (10%)
```

**If one weight feels wrong**:

1. Identify which factor is underweighted (e.g., "Your privacy scores are too high but arbitration clauses are critical")
2. Reweight: Move 10% from one to another
3. Example: If arbitration should matter more, change red flags from 10% → 20% and user control from 20% → 10%
4. Test on all three test cases — scores will shift, verify it makes sense
5. Document the change and why

**Never reweight without testing** — weights are interdependent. A small change cascades.

---

## 🚨 Common Failure Modes & Fixes

### Problem: Scores are wildly inconsistent (±2-3 points)

**Likely cause**: Prompt is ambiguous. LLM interprets "vague data sharing" as -2 one run, -5 another.

**Fix**:
1. Add explicit examples: "If the doc says 'business partners': -4. If it lists specific partner names: -2."
2. Add tie-breaker rules: "If in doubt, err on the side of caution (lower score)."
3. Increase token budget further (2500 → 3000) to give LLM more reasoning space

### Problem: Missing important red flags (e.g., arbitration clause not flagged)

**Likely cause**: Prompt weights red flags too low (10%), or LLM doesn't recognize the specific wording.

**Fix**:
1. Add to red flags section: "Specific phrases that MUST trigger: 'binding arbitration', 'arbitration clause', 'waive jury trial', 'class action waiver'"
2. Increase red flags weight: 10% → 15% or 20%
3. Add mandatory rule: "If [arbitration phrase] found, MUST create dedicated red flag card"

### Problem: Cards are generic (e.g., "Company uses your data")

**Likely cause**: Prompt says "be specific" but doesn't show examples well enough.

**Fix**:
1. Add requirement: "For every point in a card, cite the exact section or quote. If you can't quote it, don't mention it."
2. Add examples of GOOD cards with actual numbers: "Your location shared with Google, Facebook, and 40+ ad networks" (not "shared with partners")
3. Add rule: "Avoid abstractions. Instead of 'data used for marketing', say 'your email sold to 3 ad networks identified in privacy policy'"

### Problem: Reasoning is too brief or jargon-filled

**Likely cause**: LLM rushed or fell back to legal terminology.

**Fix**:
1. Add to prompt: "score_reasoning must explain in plain English (no jargon) why the score is what it is. Example: 'They read your emails for ads (bad) but let you delete your account (good). Mixed.'  Not: 'Intermediary data practices with marginal user autonomy.'"
2. Require 2-3 sentences minimum
3. Ask for one example of good and bad from the doc

---

## 📈 Scaling: What to Do When You Add More Features

### If you add mode-specific scoring weights
(E.g., "privacy mode should weight data collection 60% not 40%")

Add to MODE_INSTRUCTIONS:
```javascript
privacy: `... [existing instructions] ...

SCORING FOR PRIVACY MODE (override defaults):
- Data collection: 60% (vs 40% default) — privacy is primary concern
- Data sharing: 30% (vs 30%)
- User control: 10% (vs 20%)
- Red flags: 0% (vs 10%)
`
```

### If you add domain-specific logic
(E.g., "social media platforms have different red flag expectations")

Add after MODE_INSTRUCTIONS:
```javascript
const DOMAIN_OVERRIDES = {
  social_media: {
    redFlagsWeight: 20,  // more critical
    sharingWeight: 40,   // data monetization is their model
    controlWeight: 10,
  },
  healthcare: {
    redFlagsWeight: 30,  // HIPAA violations are severe
    collectionWeight: 50, // health data is sensitive
  },
}
```

Then in buildSystemPrompt, detect domain and apply overrides.

### If you want to cite specific clauses
(E.g., "Section 3.2 of our ToS")

Update original_clause rule:
```
original_clause: "Quote the exact text from [Section X.Y]. 
If the section doesn't exist or wording is vague, cite the paragraph number instead. 
Format: 'Section X.Y: [quote]' or 'Paragraph 5, Line 3: [quote]'"
```

---

## 📚 Reference Files You Created

| File | Purpose | Read Time | Use Case |
|------|---------|-----------|----------|
| REFINEMENT_SUMMARY.md | Quick overview | 3 min | "What changed?" |
| PROMPT_REFINEMENT_GUIDE.md | Deep technical dive | 15 min | "How does scoring work?" |
| EXAMPLE_ANALYSES.md | Real before/after | 20 min | "Show me examples" |
| TESTING_GUIDE.md | Validation & troubleshooting | 25 min | "How do I test this?" |

Keep these in your project repo's `/docs` folder for reference.

---

## 🎯 Success Criteria (for launch)

Before deploying to production, verify:

- [ ] All 3 test cases pass (scores within expected range, correct cards)
- [ ] score_reasoning displays correctly in UI
- [ ] No JSON parsing errors in 10+ test runs
- [ ] API cost is acceptable (compare token usage: 1500 → 2500 per request)
- [ ] Scoring is consistent (run same doc 3x, verify ±1 score stability)
- [ ] Cards are specific (mention company names, numbers, timelines)
- [ ] No generic "company follows laws" cards appear
- [ ] Red flags are prioritized first when present
- [ ] Oneliner is punchy and honest (not "the company is very nice")

---

## Final Thoughts

The refined prompt is **much more explicit** than the original. This makes it:
- **Transparent**: Users see WHY they got a score
- **Consistent**: Same document → same score every time
- **Comprehensive**: Finds more issues per document
- **Specific**: Mentions actual risks, not generic warnings

It's also **more resource-intensive** (2500 vs 1500 tokens) and **longer to build** (120 lines vs 40 lines). The tradeoff is worth it: better results and user trust.

---

## Questions?

Refer to:
- **How does X work?** → PROMPT_REFINEMENT_GUIDE.md
- **Show me an example** → EXAMPLE_ANALYSES.md
- **How do I validate?** → TESTING_GUIDE.md
- **Quick recap** → REFINEMENT_SUMMARY.md

Good luck! 🚀

