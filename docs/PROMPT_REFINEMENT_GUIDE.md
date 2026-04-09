# LegalLens Prompt Refinement Guide

## What Changed & Why

Your original prompt was **good but vague**. The new prompt is **explicit and structured**, giving the LLM clear reasoning frameworks.

---

## 1. Trust Score: From Magic to Formula 🎯

### BEFORE
```
score: <integer 1-10 where 1=extremely dangerous, 10=very fair>
score 1-3 = dangerous, 4-6 = mixed, 7-10 = safe
```
**Problem**: The LLM had to guess the scoring logic. Different runs gave inconsistent scores.

### AFTER
```
Score from 1-10 based on THESE FACTORS (weighted by severity):
- Data collection practices (40%): Limited specific = +8-10. Broad tracking = -5. Unclear = -3.
- Data sharing & third parties (30%): No third-party = +8-10. Vague "partners" = -4. Ad networks = -2.
- User control & transparency (20%): Full opt-out = +8-10. Limited = +4. None = -5.
- Dark patterns & red flags (10%): None = +2. One red flag = -2. Multiple = -4 each.

HOW TO SCORE:
1. Identify each risk factor
2. Assign penalty (-5 to 0) or bonus (0 to +2)
3. Aggregate and normalize to 1-10
4. Round to integer
```

**Benefit**: Transparent, reproducible, weighted by severity.

---

## 2. Score Reasoning: New Field 💡

### BEFORE
The app just showed a number. User had no idea WHY it was a 4 vs a 6.

### AFTER
Now includes `score_reasoning` field:
```json
{
  "score": 4,
  "verdict": "warn",
  "score_reasoning": "Weak privacy: location tracking + no opt-out. User rights OK (can delete). Billing unclear. Score: 4 (warn)."
}
```

**Frontend Update**: The ScoreBadge now displays this reasoning below the score bar.

---

## 3. Section Prioritization: Why Max 5 → Max 8? 📊

### BEFORE
```
Rules:
- Maximum 5 sections
- Each section max 4 bullet points
```
**Problem**: If a document had 8 important findings, you lost 3. And they were arbitrary limits.

### AFTER
```
Create cards for ONLY the most important findings. You can have UP TO 8 CARDS, 
but only if all are valuable. Fewer is OK (2-3 good cards > 8 mediocre ones).

PRIORITY ORDER (include only if found):
1. 🚩 CRITICAL RED FLAGS (binding arbitration, auto-renewal, data selling)
2. 📊 DATA COLLECTION (what's being collected, scope, tracking)
3. 👥 DATA SHARING (third parties, advertisers, law enforcement)
4. 🔒 PRIVACY CONTROLS (opt-out, deletion, export, tracking controls)
5. ✊ USER RIGHTS (cancellation, account deletion, data portability)
6. 💰 BILLING & AUTO-RENEWAL (hidden fees, renewal mechanics)
7. ⚖️ LIABILITY & DISPUTES (arbitration, class action waivers)
8. 🛡️ SECURITY & DATA PROTECTION (encryption, breach notification, retention)
```

**Benefit**: 
- More cards when needed, fewer when document is simple
- Explicit priority order (red flags ALWAYS show if present)
- LLM skips boilerplate like "we comply with law"

---

## 4. Mode-Specific Instructions: Now Hyper-Detailed 🎭

### Privacy Mode Example

#### BEFORE
```
Focus ONLY on privacy: what personal data is collected, how it is used, 
who it is shared with, tracking & cookies, and what control the user has over their data.
```

#### AFTER
```
Focus ONLY on data privacy (categories 1-2):
- What specific personal data types are collected? 
  (name, email, location, behavior, biometrics, device info)
- How is data used? 
  (service improvement, advertising, analytics, third-party sales)
- Who has access? 
  (service providers, advertisers, government via legal requests)
- Tracking & cookies: Are cookies/pixels used? Is opt-out possible?
- Data retention: How long is data kept? Can it be deleted?
- Consent: Is consent explicit or buried? Is opt-in or opt-out default?
Skip general disclaimers. Focus on concrete practices.
```

**Benefit**: LLM knows exactly what to look for, not a vague directive.

---

## 5. Plain English Rule: From Suggestion to Requirement ✍️

### BEFORE
```
items must be in plain English — no legal jargon
```
Vague. LLM might still include jargon.

### AFTER
```
Each item in "items" array: plain English, no jargon, actionable. 1-2 sentences max.

EXAMPLE GOOD CARDS vs BAD:
❌ BAD: "The company follows applicable laws" (generic, not useful)
✅ GOOD: "Your location is tracked continuously and shared with 50+ ad partners"
```

**Benefit**: Clear before/after comparison. LLM knows what to avoid.

---

## 6. Original Clause: Accountability 📝

### BEFORE
```
original_clause: The actual excerpt or paraphrase from the legal text
```
Could be made up or paraphrased too loosely.

### AFTER
```
original_clause: Exact or close paraphrase from the document (under 60 words). 
Quote the contract language that triggered this finding.

If you can't find supporting text, don't include that point.
```

**Benefit**: LLM must find evidence in the actual document, not hallucinate.

---

## 7. Increased Token Budget 🔧

### BEFORE
```
max_tokens: 1500
```

### AFTER
```
max_tokens: 2500
```

**Why**: 
- Mode-specific instructions are longer
- 8 possible cards need more tokens
- Score reasoning field needs space

---

## 8. JSON Schema Improvements 📋

### BEFORE
```json
{
  "oneliner": "...",
  "score": 5,
  "verdict": "warn",
  "sections": [...]
}
```

### AFTER
```json
{
  "oneliner": "...",
  "score_reasoning": "Brief 2-3 sentence explanation...",
  "score": 5,
  "verdict": "warn",
  "sections": [...]
}
```

**New field**: `score_reasoning` — visible to user in UI.

---

## Example: How Scoring Now Works

### Document: A VPN Service ToS

**Step 1: Identify Risk Factors**
- Data collection: Tracks VPN usage logs (logs IP, bandwidth) → -3 (concerning but disclosed)
- Data sharing: No third parties mentioned → +8 (good)
- User control: Can delete account, logs deleted after 30 days → +6 (decent)
- Dark patterns: None detected → +2

**Step 2: Weighted Sum**
```
((-3 + 8) * 0.40) +    // Data: +2 * 0.4 = +0.8
((+8) * 0.30) +         // Sharing: +2.4
((+6) * 0.20) +         // Control: +1.2
((+2) * 0.10)           // Red flags: +0.2
= 0.8 + 2.4 + 1.2 + 0.2 = 4.6
```

**Step 3: Normalize & Round**
- 4.6 rounds to 5
- Verdict: "warn" (score 4-6)

**Step 4: Reasoning**
```
"Weak privacy: keeps VPN logs for 30 days despite no-log promise. 
Data not shared (good). Can delete account. Score: 5 (warn)."
```

---

## Example: Section Prioritization

### Document: Spotify ToS

**Found Findings:**
- Auto-renewal trap (Section 7.2)
- User can delete data (Section 8.1)
- Location tracking (Section 3.4)
- Binding arbitration (Section 10.3)
- Billing: Monthly/yearly plans

**Prioritized Output (6 cards):**
1. 🚩 "Auto-Renewal Trap" (CRITICAL, always include)
2. ⚖️ "Binding Arbitration Clause" (LEGAL RED FLAG)
3. 📊 "Location & Activity Tracking" (PRIVACY)
4. 👥 "Data Sharing with Ad Partners" (DATA SHARING)
5. ✊ "Can Delete Your Account" (USER RIGHTS)
6. 💰 "Monthly Auto-Renewal" (BILLING)

---

## Testing the Refinements

### Test Case 1: Google Privacy Policy
**Expected**: 
- Score 3-4 (danger/warn) due to extensive tracking
- Reasoning mentions: broad data collection, many partners, limited opt-out
- Cards include: Location tracking, Ad partner sharing, Limited privacy controls

### Test Case 2: Small SaaS App
**Expected**:
- Score 7-8 (safe) if transparent
- Reasoning mentions: clear collection, no third-party sharing, easy cancellation
- Cards include: What's collected, User deletion rights, Straightforward billing

### Test Case 3: Sketchy Free Service
**Expected**:
- Score 2-3 (danger)
- Reasoning mentions: auto-renewal trap, vague data sharing, dark patterns
- Cards include: Auto-Renewal Red Flag, Unclear Data Sharing, Arbitration Clause

---

## How to Further Refine

### If scores are still inconsistent:
1. Add more granular thresholds (e.g., "video tracking" = -2, "location tracking" = -4)
2. Provide example documents with expected scores

### If sections are missing important findings:
1. Add more items to the PRIORITY ORDER list
2. Provide examples of what to look for in each category

### If reasoning is vague:
1. Ask LLM to cite the specific clause causing the score deduction
2. Add "Must cite section 3.2 if mentioning..."

---

## Summary of Changes

| Aspect | Before | After | Impact |
|--------|--------|-------|--------|
| Score logic | Vague | Weighted formula (40/30/20/10) | Transparent, reproducible |
| Score reasoning | None | Shown in UI | User understands WHY |
| Max sections | 5 hard limit | 2-8 flexible | Adapt to document complexity |
| Mode instructions | Brief | Detailed with examples | LLM knows what to extract |
| Plain English rule | Suggested | Required with examples | Fewer jargon violations |
| Original clauses | Paraphrase OK | Must cite or skip | Accountability |
| Token budget | 1500 | 2500 | More space for reasoning |
| JSON schema | 3 fields | 4 fields | New `score_reasoning` field |

---

## Next Steps

1. **Test with real documents** (Google, Apple, small SaaS)
2. **Monitor consistency** across multiple runs
3. **Gather user feedback** on scoring accuracy
4. **Refine weights** if certain factors seem under/over-weighted
5. **Add examples** to the prompt for each mode if LLM seems confused

