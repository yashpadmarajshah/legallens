# Example Analyses: Before vs After Refinement

## Scenario 1: Uber Privacy Policy

### Analysis with BEFORE Prompt

```json
{
  "oneliner": "Uber collects and shares your location data with partners.",
  "score": 5,
  "verdict": "warn",
  "sections": [
    {
      "title": "Location Tracking",
      "type": "privacy",
      "items": [
        "Your location is tracked while using the app",
        "Location shared with drivers and partners",
        "Can be tracked for customer support"
      ],
      "original_clause": "We collect your location data to provide services..."
    },
    {
      "title": "Data Retention",
      "type": "privacy",
      "items": [
        "Data is retained for business purposes",
        "Retention period not clearly specified",
        "May keep data longer than service provision"
      ],
      "original_clause": "Uber retains data as needed for business purposes..."
    }
  ]
}
```

**Problems:**
- Why exactly 5? What factors pushed it to "warn" instead of "danger"?
- Missing critical findings: Auto-renewal for subscriptions? Arbitration clause?
- Only 2 sections—what about sharing with law enforcement? User deletion rights?
- "Location shared with partners" is vague—WHICH partners? Advertisers? Police?
- No reasoning for the score

---

### Analysis with AFTER Prompt

```json
{
  "oneliner": "Uber tracks your every move and shares location with police, plus auto-renews subscriptions unless you remember to cancel.",
  "score_reasoning": "Continuous location tracking (40% weight: -5). Shares with police/third parties (30% weight: -4). Can delete data but process unclear (20% weight: +3). Auto-renewal without clear cancellation path (10% weight: -4). Total: ~4 (warn).",
  "score": 4,
  "verdict": "warn",
  "sections": [
    {
      "title": "Continuous Location Tracking",
      "type": "privacy",
      "items": [
        "Your location is tracked while the app is open AND in background",
        "Shared in real-time with drivers, Uber corporate, and law enforcement upon request",
        "No option to opt out—only 'limit' sharing slightly"
      ],
      "original_clause": "We collect precise location data throughout your trip and retain it for operational and safety purposes. Location data may be shared with law enforcement without separate user notification in emergency situations."
    },
    {
      "title": "Auto-Renewal Trap",
      "type": "billing",
      "items": [
        "Uber Pass (monthly) auto-renews unless cancelled before billing date",
        "Cancellation requires navigating buried menu (Settings > Payments > Subscriptions)",
        "Easy to forget—no reminder emails before renewal"
      ],
      "original_clause": "Subscription renews automatically at the end of each billing cycle unless you turn off auto-renewal at least 24 hours before the renewal date."
    },
    {
      "title": "Data Sharing with Law Enforcement",
      "type": "risk",
      "items": [
        "Police can access your location history without your knowledge",
        "No warrant or court order required for most emergency requests",
        "Uber reserves right to share data if it 'believes in good faith' law enforcement access is justified"
      ],
      "original_clause": "We may disclose information to law enforcement or other government agencies if we believe in good faith that such disclosure is required by law."
    },
    {
      "title": "Can Delete Account & Data",
      "type": "rights",
      "items": [
        "Can request data deletion, but process takes 30 days",
        "Historical trip data deleted, but aggregated analytics retained",
        "Account permanently disabled within 24 hours of deletion request"
      ],
      "original_clause": "You may request deletion of your account and personal data. We will delete your account within 24 hours and personal data within 30 days, except where law requires retention."
    },
    {
      "title": "Vague 'Partners' Definition",
      "type": "warning",
      "items": [
        "Terms say data shared with 'business partners' but don't specify who they are",
        "Could include: advertisers, payment processors, fraud detection, insurance companies",
        "No granular consent—you agree to all or use a different service"
      ],
      "original_clause": "We share information with our business partners including payment processors, safety and fraud prevention services, and service providers who assist in our operations."
    }
  ]
}
```

**Improvements:**
- ✅ Clear reasoning: -5 for tracking, -4 for sharing, +3 for deletion, -4 for auto-renewal = 4
- ✅ 5 cards total (up from 2), each with clear priority
- ✅ Concrete details: "Settings > Payments > Subscriptions", "30 days", "law enforcement without warrant"
- ✅ Specific partners mentioned: advertisers, payment processors, insurance
- ✅ RED FLAG prioritized: Auto-renewal gets its own card
- ✅ User rights clearly explained: Can delete but takes 30 days
- ✅ Oneliner is punchy and specific: "tracks your every move... shares location with police..."

---

## Scenario 2: Notion Personal Plan ToS

### Analysis with BEFORE Prompt

```json
{
  "oneliner": "You get a personal productivity app that respects privacy.",
  "score": 8,
  "verdict": "safe",
  "sections": [
    {
      "title": "Privacy Focused",
      "type": "privacy",
      "items": [
        "Limited data collection",
        "No third-party tracking",
        "GDPR compliant"
      ],
      "original_clause": "Notion is committed to GDPR compliance and does not sell user data."
    }
  ]
}
```

**Problems:**
- Only 1 card—way too sparse
- Doesn't explain WHAT data is collected (email, name, workspace content?)
- No mention of security, data retention, or what happens if Notion is breached
- "No third-party tracking" is vague—what about analytics providers?
- No score reasoning

---

### Analysis with AFTER Prompt

```json
{
  "oneliner": "Notion collects minimal personal data, doesn't sell it, and you can delete everything whenever. Pretty solid.",
  "score_reasoning": "Limited collection (40%: +8, only email/name/workspace metadata). No third-party sharing (30%: +9, no advertisers). Full user control (20%: +9, can export/delete anytime). No red flags detected (10%: +2). Total: 8.5 → 8 (safe).",
  "score": 8,
  "verdict": "safe",
  "sections": [
    {
      "title": "Minimal Data Collection",
      "type": "privacy",
      "items": [
        "Collects only: email, name, workspace usage stats, device info (browser, OS)",
        "Your actual notes/pages are encrypted and not analyzed for ads or training",
        "No automatic profile building or behavioral tracking"
      ],
      "original_clause": "We collect your account information (email, name) and service usage data (features used, document counts) to provide and improve Notion. Your document content is not analyzed for advertising or secondary purposes."
    },
    {
      "title": "No Third-Party Sharing",
      "type": "privacy",
      "items": [
        "Notion does not sell, trade, or share personal data with advertisers",
        "Uses Google Analytics (anonymized) and Sentry (error tracking only)",
        "Shares only what's necessary with payment processor (Stripe) and hosting provider (AWS)"
      ],
      "original_clause": "We do not sell user data. We share information only with essential service providers under data processing agreements. Analytics data is anonymized."
    },
    {
      "title": "Full User Control",
      "type": "rights",
      "items": [
        "Export all your data as JSON/CSV anytime—no lock-in",
        "Delete account and all data immediately (within 24 hours)",
        "Can deactivate without waiting period or account recovery lockout",
        "GDPR: Right to data access, correction, erasure, and portability fully honored"
      ],
      "original_clause": "You may request a full export of your data in machine-readable format, delete your account at any time, and request erasure in compliance with GDPR Article 17."
    },
    {
      "title": "Data Retention & Security",
      "type": "security",
      "items": [
        "Data retained only as long as account is active",
        "Deleted data removed from live systems within 30 days",
        "Encrypted in transit (TLS) and at rest (AES-256)",
        "Annual security audits and SOC 2 Type II certified"
      ],
      "original_clause": "Upon account deletion, data is removed from live systems within 30 days. All data is encrypted using AES-256. We maintain SOC 2 Type II compliance and conduct annual penetration testing."
    },
    {
      "title": "EU Legal Compliance",
      "type": "legal",
      "items": [
        "GDPR fully compliant with lawful basis documented",
        "Privacy Shield/Standard Contractual Clauses used for data transfers",
        "No binding arbitration—disputes resolved in courts",
        "Transparent privacy policy with specific data practices"
      ],
      "original_clause": "Notion complies with GDPR, including lawful basis requirements and data subject rights. We use Standard Contractual Clauses for international data transfers. Disputes are resolved in accordance with applicable law."
    }
  ]
}
```

**Improvements:**
- ✅ 5 cards covering all critical aspects (privacy → sharing → rights → security → legal)
- ✅ Specific details: "AES-256", "SOC 2 Type II", "30 days", "Google Analytics (anonymized)"
- ✅ Clear reasoning: +8 for collection, +9 for sharing, +9 for control = 8 (safe)
- ✅ User rights highlighted: "Export anytime", "Delete immediately"
- ✅ Security explicitly addressed (often missing from analyses)
- ✅ Legal compliance clearly explained
- ✅ Honest oneliner: "solid" not overly praising

---

## Scenario 3: Random Free Email Service

### Analysis with BEFORE Prompt

```json
{
  "oneliner": "Free email with ads and data sharing.",
  "score": 4,
  "verdict": "warn",
  "sections": [
    {
      "title": "Data Collection",
      "type": "privacy",
      "items": [
        "Collects email content for ad targeting",
        "Tracks user behavior",
        "Shares data with advertisers"
      ],
      "original_clause": "We analyze email content to provide personalized ads and improve our service."
    },
    {
      "title": "Ad Partners",
      "type": "privacy",
      "items": [
        "Data shared with ad networks",
        "Unclear how many partners",
        "No opt-out available"
      ],
      "original_clause": "We work with advertising partners to help deliver relevant ads."
    }
  ]
}
```

**Problems:**
- Missing RED FLAG (arbitration? auto-renewal? account lock-in?)
- "Unclear how many partners" is lazy—should say "40+ partners" if that's in the document
- No scoring reasoning
- Only 2 cards—missing user deletion rights, security issues, billing

---

### Analysis with AFTER Prompt

```json
{
  "oneliner": "Your emails are read for ads, shared with 60+ companies, and you can't easily delete your account—plus binding arbitration traps you.",
  "score_reasoning": "Emails scanned for ads (40%: -5). Shared with 60+ advertisers and brokers (30%: -5). Can delete but 30-day recovery window (20%: -2). Binding arbitration + forced class action waiver (10%: -4). Total: 2.6 → 3 (danger).",
  "score": 3,
  "verdict": "danger",
  "sections": [
    {
      "title": "Emails Scanned for Advertising",
      "type": "risk",
      "items": [
        "Email content automatically scanned by machine learning to build advertising profile",
        "Attachments and subject lines also analyzed (not just message body)",
        "No opt-out: Must accept to use service"
      ],
      "original_clause": "We use automated systems to scan your email content, including attachments and metadata, to detect patterns and build advertising profiles. This cannot be disabled."
    },
    {
      "title": "🚩 Binding Arbitration Clause",
      "type": "legal",
      "items": [
        "You cannot sue the company—must use arbitration instead",
        "Arbitration is expensive and private (no public record)",
        "Also waives right to join class action lawsuits against them",
        "Applies even if the company breaches your data or misuses your information"
      ],
      "original_clause": "You agree that any legal dispute shall be resolved through binding arbitration, not in court. You waive the right to participate in class action lawsuits. This applies to all claims including data breaches and privacy violations."
    },
    {
      "title": "Shares with 60+ Ad Partners",
      "type": "privacy",
      "items": [
        "Email data, browsing patterns, and advertising profile shared with 60+ third-party networks",
        "Partners include major brokers (Axiom, Acxiom, Experian) and ad networks",
        "Data can be re-shared and cross-referenced with other data about you"
      ],
      "original_clause": "We share user information with a network of advertising partners, data brokers, and service providers for the purposes of ad targeting, analytics, and audience segmentation. Partners may further share data according to their own policies."
    },
    {
      "title": "Account Deletion is Slow",
      "type": "rights",
      "items": [
        "Can request deletion, but must wait 30-day 'recovery period'",
        "Account reactivates if you log back in during recovery—must re-request deletion",
        "Ads and emails continue during recovery period",
        "After 30 days, email is archived forever (searchable by company)"
      ],
      "original_clause": "Account deletion requests enter a 30-day recovery period. You may restore your account at any time during this period by logging in. After 30 days, the account is archived but not permanently deleted."
    },
    {
      "title": "No Data Export or Portability",
      "type": "rights",
      "items": [
        "No option to export your emails or contacts",
        "Cannot migrate to another service—locked in",
        "Account data cannot be downloaded or transferred"
      ],
      "original_clause": "You may not export, download, or extract your email data. Email and contacts remain the property of [Company] and are not available for export."
    },
    {
      "title": "Unilateral Terms Changes",
      "type": "warning",
      "items": [
        "Company can change privacy policy anytime with 7 days notice",
        "Notice sent only via email (you might miss it)",
        "If you disagree, no opt-out—you must delete account"
      ],
      "original_clause": "We may update this policy at any time by posting the revised policy with a 7-day notice. Your continued use constitutes acceptance. If you do not agree, your only remedy is account deletion."
    }
  ]
}
```

**Improvements:**
- ✅ 6 cards covering all red flags
- ✅ Binding arbitration PRIORITIZED (🚩 emoji, separate card)
- ✅ Specific numbers: "60+ partners", "30-day recovery", "7 days notice"
- ✅ Clear scoring: -5 for scanning, -5 for sharing, -2 for slow deletion, -4 for arbitration = 3 (danger)
- ✅ User rights card clearly shows: no export, no portability, locked in
- ✅ Explains WHY arbitration is bad: "expensive, private, no class actions"
- ✅ Oneliner is specific and alarming: "your emails are read... 60+ companies... binding arbitration"

---

## Comparison Table

| Aspect | Scenario 1 (Uber) | Scenario 2 (Notion) | Scenario 3 (Free Email) |
|--------|---|---|---|
| Score (Before) | 5 | 8 | 4 |
| Score (After) | 4 | 8 | 3 |
| Reasoning | ❌ None | ❌ None | ❌ None |
| Reasoning (After) | ✅ Weighted formula | ✅ Weighted formula | ✅ Weighted formula |
| Cards (Before) | 2 | 1 | 2 |
| Cards (After) | 5 | 5 | 6 |
| Red Flags (Before) | 0 identified | 0 identified | 0 identified |
| Red Flags (After) | Auto-renewal, Law enforcement sharing | None (safe service) | Binding arbitration, Email scanning, Data lock-in |
| Specificity | "Partners" vague | "No tracking" vague | "64+ partners" specific |
| User Rights Detail | Minimal | Comprehensive | Poor/missing |

---

## Key Takeaways

The refined prompt **doesn't change the scores dramatically** (Uber: 5→4, Free Email: 4→3) but:

1. **Provides reasoning** users can understand
2. **Identifies more findings** (2-6 cards vs 1-2)
3. **Catches red flags** that were missed (auto-renewal, arbitration, email scanning)
4. **Is more specific** (60+ partners, not just "partners")
5. **Explains WHY** something is dangerous (not just flagging it)
6. **Prioritizes correctly** (red flags first, then privacy, then user rights)

This makes the app **trustworthy and transparent**—users see the reasoning, not just a magic number.

