# LegalLens Prompt Refinement: Quick Summary

## Changes Made ✅

### 1. **Prompt (sarvamApi.js)**

#### What Changed:
- **Mode Instructions**: Expanded from 1 line each to 5-10 lines with specific examples
- **Trust Score Reasoning**: Added explicit weighted formula (40/30/20/10)
- **Section Prioritization**: Increased max from 5 to 8 cards with priority ordering
- **JSON Schema**: Added new `score_reasoning` field
- **Examples**: Added before/after comparison of good vs bad cards
- **Token Budget**: Increased from 1500 to 2500 for more detailed responses

#### Why:
- LLM now has **explicit instructions** instead of guessing
- Scoring is **transparent and reproducible**
- Can create **more cards when needed**, fewer when document is simple
- **User-visible reasoning** for the score

---

### 2. **ScoreBadge Component (ScoreBadge.jsx)**

#### What Changed:
```jsx
// BEFORE
<ScoreBadge score={result.score} verdict={result.verdict} />

// AFTER
<ScoreBadge score={result.score} verdict={result.verdict} reasoning={result.score_reasoning} />
```

- Added `reasoning` prop
- Displays reasoning text below the score bar
- Improved layout with better spacing and font sizes

#### Why:
- Users see **WHY the score is what it is**
- Builds **trust and transparency**

---

### 3. **App Component (App.jsx)**

#### What Changed:
```jsx
// BEFORE
{result.score && <ScoreBadge score={result.score} verdict={result.verdict} />}

// AFTER
{result.score && <ScoreBadge score={result.score} verdict={result.verdict} reasoning={result.score_reasoning} />}
```

#### Why:
- Passes the new `score_reasoning` field to the UI

---

### 4. **Documentation (New Files)**

Created two guides:
- **PROMPT_REFINEMENT_GUIDE.md** - Deep dive into what changed and why
- **EXAMPLE_ANALYSES.md** - Before/after comparison with 3 real scenarios

---

## Key Improvements 🎯

| Feature | Before | After | Impact |
|---------|--------|-------|--------|
| **Score Logic** | "1=dangerous, 10=fair" | Weighted formula (40/30/20/10) | Transparent & reproducible |
| **Score Visibility** | Just a number | Includes reasoning text | User understands WHY |
| **Max Cards** | Hard limit: 5 | Flexible: 2-8 | Adapts to document complexity |
| **Mode Instructions** | Vague (1 line each) | Detailed (5-10 lines each) | LLM knows exactly what to extract |
| **Red Flag Priority** | Mixed with others | First card if present | Critical issues stand out |
| **Specificity** | "Data shared with partners" | "60+ ad networks: Google, Facebook, etc." | Users know actual risks |
| **Token Budget** | 1500 | 2500 | More room for detailed reasoning |

---

## Before vs After Example 📊

### Uber Analysis

**BEFORE:**
```json
{
  "score": 5,
  "verdict": "warn",
  "sections": [
    {
      "title": "Location Tracking",
      "items": ["Tracked while using app", "Shared with drivers and partners"]
    }
  ]
}
```
❌ Why 5? Why mixed? What partners? Only 1 card.

**AFTER:**
```json
{
  "score": 4,
  "verdict": "warn",
  "score_reasoning": "Continuous location tracking (40%: -5). Shares with police/third parties (30%: -4). Can delete but process unclear (20%: +3). Auto-renewal dark pattern (10%: -4). Total: 4 (warn).",
  "sections": [
    {
      "title": "Continuous Location Tracking",
      "type": "privacy",
      "items": ["Tracked in background", "Shared with law enforcement without warrant", "No real opt-out"]
    },
    {
      "title": "Auto-Renewal Trap",
      "type": "billing",
      "items": ["Auto-renews unless cancelled in buried menu", "Easy to forget—no reminder emails"]
    },
    {
      "title": "Data Sharing with Law Enforcement",
      "type": "risk",
      "items": ["Police access without warrant", "No notification when accessed"]
    }
  ]
}
```
✅ Clear reasoning. 3+ cards. Specific threats identified.

---

## Testing Checklist ✓

Before deploying, test with:

- [ ] **Google Privacy Policy** → Expect score 2-3 (danger), reasoning mentions: broad tracking, many partners, limited opt-out
- [ ] **Notion Personal Plan** → Expect score 8-9 (safe), reasoning mentions: minimal collection, no selling, full user control
- [ ] **Sketchy Free Email** → Expect score 2-3 (danger), includes red flag card for: arbitration, email scanning, auto-renewal
- [ ] **Small SaaS (e.g., linear.app)** → Expect score 7-8 (safe), highlighting: transparent privacy, good user rights

---

## How to Further Refine 🔧

### If Scores Are Inconsistent:
1. Add example documents with expected scores to the prompt
2. Provide more granular thresholds (e.g., "video tracking = -2, location tracking = -4")
3. Ask LLM to show calculation: "Score breakdown: data collection (-3) + sharing (+2) + control (-1) = -2 → normalize to 4"

### If Sections Are Missing Important Findings:
1. Add to PRIORITY ORDER list
2. Provide examples: "If you find: [X clause], create a card titled [Y]"
3. Increase token budget further (currently 2500, can go to 3000+)

### If Cards Are Too Generic:
1. Add more specific red flag examples
2. Require citations: "If claiming [X], quote the clause"
3. Add instruction: "Avoid generic terms. Instead of 'data used for marketing', say 'your location sold to 40+ ad brokers'"

### If User Feedback Shows Scoring Issues:
1. Adjust weights (currently 40% collection, 30% sharing, 20% control, 10% red flags)
2. Add domain-specific logic (e.g., SaaS scores different from social media)
3. Create mode-specific weights (privacy mode might weight data collection at 60% instead of 40%)

---

## Files Modified

```
/mnt/project/
├── sarvamApi.js              ← REFINED PROMPT (40→120 lines)
├── ScoreBadge.jsx            ← ADDED reasoning display
├── App.jsx                   ← UPDATED prop pass
├── PROMPT_REFINEMENT_GUIDE.md  ← NEW comprehensive guide
└── EXAMPLE_ANALYSES.md         ← NEW before/after examples
```

---

## Next Steps

1. **Test the refined prompt** with real documents
2. **Gather user feedback** on scoring accuracy and card usefulness
3. **Monitor API costs** (higher token budget = slightly higher cost)
4. **Iterate based on results** using the guides as reference

---

## Questions? 🤔

Refer to:
- **PROMPT_REFINEMENT_GUIDE.md** - Detailed explanation of each change
- **EXAMPLE_ANALYSES.md** - Real before/after examples
- **sarvamApi.js** - The actual refined prompt (heavily commented)

