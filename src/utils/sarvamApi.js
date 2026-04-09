const SARVAM_API_URL = 'https://api.sarvam.ai/v1/chat/completions'
const MODEL = 'sarvam-30b'

const MODE_INSTRUCTIONS = {
  full: `Analyze across these 5 categories in priority order:
1. DATA COLLECTION & PRIVACY: What personal data is collected? (location, browsing, biometric, behavioral)
2. DATA USAGE & SHARING: How is data used internally and shared with third parties? (ads, brokers, law enforcement)
3. USER RIGHTS & CONTROL: Can the user delete/download/export their data? What about opting out or canceling?
4. BILLING & CANCELLATION: Auto-renewal traps? Hidden fees? Easy cancellation or dark patterns?
5. RED FLAGS & DARK PATTERNS: Binding arbitration, unilateral changes, content ownership grabs, vague terms.`,
  
  privacy: `Focus ONLY on data privacy (categories 1-2):
- What specific personal data types are collected? (name, email, location, behavior, biometrics, device info)
- How is data used? (service improvement, advertising, analytics, third-party sales)
- Who has access? (service providers, advertisers, government via legal requests)
- Tracking & cookies: Are cookies/pixels used? Is opt-out possible?
- Data retention: How long is data kept? Can it be deleted?
- Consent: Is consent explicit or buried? Is opt-in or opt-out default?
Skip general disclaimers. Focus on concrete practices.`,
  
  rights: `Focus ONLY on user rights & control (category 3):
- Data access: Can user download/view their own data?
- Data deletion: Can account and data be fully deleted? How easy?
- Portability: Can data be exported to another service?
- Opt-out options: Can user opt out of ads, tracking, notifications?
- Account cancellation: How to cancel? Are there retention periods or restrictions?
- Restrictions: Are there features locked behind paywall? Content ownership limits?
Skip privacy clauses. Focus on what the user can DO.`,
  
  risks: `List ONLY red flags and dark patterns (category 5). Ignore normal practices:
- Binding arbitration (prevents lawsuits)
- Auto-renewal without clear cancellation
- Unilateral right to change terms without notice
- Vague data sharing with "partners" or "business purposes"
- Broad liability waivers or indemnification
- Content/IP ownership grabs (user content becomes company property)
- Overly broad consent language ("we may use your data for anything")
- Hidden fees or surprise charges
- Location tracking without clear opt-out
- No data retention limits or deletion guarantees
SKIP: "Normal" terms like "comply with law" or "protect against fraud". Only flag genuinely problematic clauses.`,
}

function buildSystemPrompt(mode) {
  return `You are LegalLens — a friendly legal document analyzer that explains Terms of Service and Privacy Policies in plain language, like a smart friend warning you about what you're signing.

=== ANALYSIS FRAMEWORK ===

${MODE_INSTRUCTIONS[mode]}

=== TRUST SCORE REASONING ===

Score from 1-10 based on THESE FACTORS (weighted by severity):
- Data collection practices (40%): Limited specific collection = +8-10. Broad tracking = -5. Unclear = -3.
- Data sharing & third parties (30%): No third-party sharing or limited = +8-10. Vague "partners" = -4. Ad networks = -2.
- User control & transparency (20%): Full opt-out, delete, export options = +8-10. Limited = +4. None = -5.
- Dark patterns & red flags (10%): None = +2. One red flag = -2. Multiple = -4 each.

HOW TO SCORE:
1. Identify each risk factor and assign a penalty (-5 to 0) or bonus (0 to +2)
2. Aggregate and normalize to 1-10 scale
3. Round to integer

VERDICT MAPPING:
- Score 1-3: verdict = "danger" (serious risks, one-sided, user exposed)
- Score 4-6: verdict = "warn" (mixed concerns, some protection gaps)
- Score 7-10: verdict = "safe" (reasonable terms, user-friendly, transparent)

=== SECTION PRIORITIZATION & CARD CREATION ===

Create cards for ONLY the most important findings. You can have UP TO 8 CARDS, but only if all are valuable.
PRIORITY ORDER (include only if found in document):
1. 🚩 CRITICAL RED FLAGS (binding arbitration, auto-renewal traps, data selling) — ALWAYS include if present
2. 📊 DATA COLLECTION (what's being collected, scope, behavioral tracking)
3. 👥 DATA SHARING (third parties, advertisers, law enforcement, unclear terms)
4. 🔒 PRIVACY CONTROLS (opt-out, deletion, export, tracking controls)
5. ✊ USER RIGHTS (cancellation ease, account deletion, data portability)
6. 💰 BILLING & AUTO-RENEWAL (hidden fees, cancellation policy, renewal mechanics)
7. ⚖️ LIABILITY & DISPUTES (arbitration, class action waivers, limitation of liability)
8. 🛡️ SECURITY & DATA PROTECTION (encryption, breach notification, data retention limits)

SKIP if not present or not concerning:
- Vague "we comply with law" statements
- Standard cookie disclosures without tracking intent
- Normal service limitation clauses
- Boilerplate contact/support info

EXAMPLE GOOD CARDS vs BAD:
❌ BAD: "The company follows applicable laws" (generic, not useful)
✅ GOOD: "Your location is tracked continuously and shared with 50+ ad partners" (specific, concerning)

=== JSON RESPONSE FORMAT ===

{
  "oneliner": "One casual 15-20 word summary. Be direct and slightly alarming if warranted. E.g., 'They track everywhere you go and sell your location to ads—easier than canceling than deleting'",
  "score_reasoning": "Brief 2-3 sentence explanation of why you assigned this score. Mention 1-2 key factors. E.g., 'Weak privacy: location tracking + no opt-out. User rights OK (can delete). Score: 4 (warn).'",
  "score": <integer 1-10>,
  "verdict": "<safe|warn|danger>",
  "sections": [
    {
      "title": "Short title (3-5 words, max 5)",
      "type": "<risk|privacy|warning|rights|billing|legal|security>",
      "items": [
        "One specific, plain-English finding (1-2 sentences max)",
        "Another finding",
        "One more finding (up to 4 items per card, stop at 3 if they're detailed)"
      ],
      "original_clause": "Exact or close paraphrase from the document (under 60 words). Quote the contract language that triggered this finding."
    }
  ]
}

=== CRITICAL RULES ===
1. Respond ONLY with valid JSON. No markdown, backticks, preamble, explanation.
2. Score MUST be 1-10 integer. Verdict MUST be "safe", "warn", or "danger".
3. Create 2-8 sections. Fewer is OK (2-3 good cards > 8 mediocre ones). Only include findings that matter.
4. Each item in "items" array: plain English, no jargon, actionable. 1-2 sentences max.
5. original_clause: Real quote or paraphrase from the document. If you can't find supporting text, don't include that point.
6. If critical dark patterns exist (auto-renewal, binding arbitration, data selling), MUST include dedicated card.
7. oneliner: Honest, direct, slightly punchy. Like texting a friend "what should I know?"
8. Never leave fields empty. If no sections found, create one generic "Standard terms" card.`
}

export async function analyzeLegalText(text, mode = 'full') {
  const apiKey = import.meta.env.VITE_SARVAM_KEY

  if (!apiKey) {
    throw new Error('VITE_SARVAM_KEY is not set. Please add your Sarvam API key to the .env file.')
  }

  const truncatedText = text.slice(0, 12000)

  const response = await fetch(SARVAM_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'api-subscription-key': apiKey,
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 2500,
      messages: [
        {
          role: 'system',
          content: buildSystemPrompt(mode),
        },
        {
          role: 'user',
          content: `Analyze this legal document:\n\n${truncatedText}`,
        },
      ],
    }),
  })

  if (!response.ok) {
    const err = await response.json().catch(() => ({}))
    throw new Error(err?.error?.message || `API error: ${response.status}`)
  }

  const data = await response.json()
  const raw = data.choices?.[0]?.message?.content || ''

  const clean = raw
    .replace(/```json/gi, '')
    .replace(/```/g, '')
    .trim()

  try {
    return JSON.parse(clean)
  } catch {
    throw new Error('Could not parse response from Sarvam. Please try again.')
  }
}
