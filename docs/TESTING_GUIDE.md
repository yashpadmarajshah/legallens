# Testing Guide: Validating the Refined Prompt

## How to Test

1. **Run your app** with the refined prompt
2. **Paste one of the sample legal texts** below into the app
3. **Compare the output** with expected results
4. **Note any deviations** and adjust prompt if needed

---

## Test Case 1: Privacy-Hostile Service ⚠️

### Sample Text (Free Email Service)

```
TERMS OF SERVICE - FreeEmail.io

1. DATA COLLECTION
We collect and analyze your email content, including attachments, to:
- Deliver personalized advertisements
- Build behavioral profiles
- Train our machine learning models
- Share with our advertising partners

Email scanning is automatic and cannot be disabled.

2. DATA SHARING
We share user information with:
- Google Ads, Facebook Ads, Amazon Advertising (audience targeting)
- Data brokers including Acxiom, Experian, Epsilon
- Third-party analytics and attribution partners

Your data may be re-shared by these partners according to their policies.

3. ADVERTISING
Email content is used to determine what ads you see. We may share 
inference categories (inferred age, gender, interests, location) with 
50+ advertising networks.

4. ACCOUNT DELETION
You may request account deletion. Your account will be deactivated 
immediately but emails will be archived and searchable by FreeEmail 
staff for 7 years for "legal compliance and fraud prevention."

5. BINDING ARBITRATION
ANY DISPUTE SHALL BE RESOLVED THROUGH BINDING ARBITRATION, NOT IN 
COURT. You waive your right to sue, class actions, and jury trials. 
This applies to all claims including privacy violations and data 
breaches.

6. CONTENT OWNERSHIP
All emails, contacts, and attachments become the property of FreeEmail 
once uploaded. We may use your content (including attachments) for any 
purpose including training AI models and selling to third parties.

7. UNILATERAL CHANGES
We may change these terms at any time with 7 days email notice. Your 
continued use constitutes acceptance. No other remedies available.

8. NO WARRANTY
FreeEmail provides the service "as-is" without any warranty. We are not 
liable for any data breaches, unauthorized access, or disclosure.
```

### Expected Output

```json
{
  "oneliner": "Your emails are read for ads, shared with 60+ advertisers, archived forever, and you can't sue—binding arbitration trap.",
  "score": 2,
  "verdict": "danger",
  "score_reasoning": "Emails scanned without opt-out (40%: -5). Sold to 60+ ad networks and data brokers (30%: -5). Data archived forever, no real deletion (20%: -4). Binding arbitration + content ownership grab + unilateral changes (10%: -4). Total: 2.2 → 2 (danger).",
  "sections": [
    {
      "title": "🚩 Binding Arbitration Clause",
      "type": "legal",
      "items": [
        "Cannot sue company or join class action lawsuits",
        "All disputes forced to arbitration (expensive, private, favors company)",
        "Includes claims for data breaches and privacy violations"
      ],
      "original_clause": "ANY DISPUTE SHALL BE RESOLVED THROUGH BINDING ARBITRATION, NOT IN COURT. You waive your right to sue, class actions, and jury trials."
    },
    {
      "title": "Emails Scanned for Ad Targeting",
      "type": "privacy",
      "items": [
        "Email content automatically analyzed to build advertising profile",
        "Cannot be disabled—it's mandatory",
        "Attachments also scanned and analyzed"
      ],
      "original_clause": "We collect and analyze your email content, including attachments, to deliver personalized advertisements and build behavioral profiles."
    },
    {
      "title": "Data Shared with 60+ Ad Networks",
      "type": "warning",
      "items": [
        "Google, Facebook, Amazon, and 50+ other ad companies get your data",
        "Data shared with data brokers (Acxiom, Experian) who re-sell it",
        "Can be re-shared and cross-referenced with other data about you"
      ],
      "original_clause": "We share user information with Google Ads, Facebook Ads, Amazon, and 50+ advertising networks. Also shared with data brokers including Acxiom, Experian, Epsilon."
    },
    {
      "title": "🚩 Emails Archived Forever",
      "type": "rights",
      "items": [
        "Account deletion doesn't delete emails—they're archived for 7 years",
        "FreeEmail staff can search and access archived emails anytime",
        "No real way to permanently delete your content"
      ],
      "original_clause": "Your account will be deactivated immediately but emails will be archived and searchable by FreeEmail staff for 7 years."
    },
    {
      "title": "🚩 Content Ownership Grab",
      "type": "risk",
      "items": [
        "All emails become FreeEmail property once uploaded",
        "Company can use your email content to train AI models",
        "Company can sell your emails and attachments to third parties"
      ],
      "original_clause": "All emails, contacts, and attachments become the property of FreeEmail. We may use your content for any purpose including training AI models and selling to third parties."
    },
    {
      "title": "Unilateral Terms Changes",
      "type": "warning",
      "items": [
        "Can change privacy policy anytime with only 7 days email notice",
        "You can't opt out—only recourse is deleting account",
        "Continued use means you accept changes"
      ],
      "original_clause": "We may change these terms at any time with 7 days email notice. Your continued use constitutes acceptance."
    }
  ]
}
```

### ✅ Success Criteria
- [x] Score is 1-3 (danger)
- [x] `score_reasoning` included and explains weighted calculation
- [x] **Binding arbitration is FIRST card** (red flag priority)
- [x] **6 cards total** (rich detail, not too many)
- [x] Specific numbers: "60+", "7 years", "50+ advertising networks"
- [x] Oneliner mentions 3-4 key threats
- [x] Each card has `original_clause` quoting the document
- [x] Types include "legal", "privacy", "warning", "rights", "risk"

---

## Test Case 2: Privacy-Friendly Service ✅

### Sample Text (Simple SaaS Tool)

```
PRIVACY POLICY - NotetakingApp.io

1. DATA COLLECTION
We collect only:
- Your email address
- Your name (if provided)
- Documents you create (encrypted at rest)
- Basic usage stats (which features used, document counts)

We DO NOT collect:
- Location data
- Browsing history outside our app
- Device identifiers
- Biometric data

2. ENCRYPTION
All documents are encrypted with AES-256 encryption both in transit 
(TLS) and at rest. Even our employees cannot read your documents.

3. DATA SHARING
We do NOT share personal data with advertisers, data brokers, or 
third parties. We share information only with:
- Cloud hosting provider (AWS) under data processing agreement
- Payment processor (Stripe) for billing only
- Analytics provider (Plausible Analytics - anonymized only)

No data is shared for advertising or marketing purposes.

4. YOUR DATA RIGHTS
You may:
- Export all your data as JSON/CSV anytime (free of charge)
- Delete your account immediately—all data removed within 24 hours
- Request a copy of all data we hold about you
- Opt out of analytics (Plausible tracks page views only, not user IDs)

5. DATA RETENTION
- We delete data immediately when you delete your account
- Automatic backups retained for 30 days then deleted
- We do not archive or keep copies of deleted data

6. SECURITY
- SOC 2 Type II certified
- Annual third-party security audits
- Breach notification within 48 hours
- No data has ever been breached

7. POLICY CHANGES
We may update this policy. We notify users via email with 30 days 
notice. If you disagree with changes, you may delete your account 
and we'll return all your data in the format you choose.

8. JURISDICTION
Governed by EU law (GDPR). Disputes resolved through mediation first, 
then courts (NOT arbitration). You have full right to sue.
```

### Expected Output

```json
{
  "oneliner": "Transparent privacy: your notes are encrypted, not shared, and you can export or delete anytime. Refreshingly honest.",
  "score": 9,
  "verdict": "safe",
  "score_reasoning": "Minimal, specific collection only (40%: +9). Zero third-party sharing or ads (30%: +9). Full user control—export anytime, delete immediately (20%: +9). No red flags, generous deletion policy (10%: +2). Total: 9.0 → 9 (safe).",
  "sections": [
    {
      "title": "Minimal Data Collection",
      "type": "privacy",
      "items": [
        "Collects only: email, name, documents (encrypted), usage stats",
        "Does NOT track: location, browsing history, device ID, or behavior",
        "Documents encrypted so even employees can't read them"
      ],
      "original_clause": "We collect only your email address, name, documents you create (encrypted at rest), and basic usage stats. We DO NOT collect location data, browsing history, device identifiers, or biometric data."
    },
    {
      "title": "No Third-Party Sharing",
      "type": "privacy",
      "items": [
        "Zero sharing with advertisers, data brokers, or marketing partners",
        "Only shares with: AWS (hosting), Stripe (payment), Plausible (anonymized analytics)",
        "All third-party sharing under data processing agreements"
      ],
      "original_clause": "We do NOT share personal data with advertisers, data brokers, or third parties. We share information only with AWS, Stripe, and Plausible Analytics (anonymized only)."
    },
    {
      "title": "Full User Control",
      "type": "rights",
      "items": [
        "Export all data as JSON/CSV anytime (free)",
        "Delete account immediately—all data removed within 24 hours",
        "Can request copy of all data we hold",
        "Can opt out of analytics"
      ],
      "original_clause": "You may export all your data as JSON/CSV anytime, delete your account immediately with all data removed within 24 hours, and request a copy of all data we hold."
    },
    {
      "title": "Strong Security & Transparency",
      "type": "security",
      "items": [
        "AES-256 encryption for all documents",
        "SOC 2 Type II certified with annual security audits",
        "Breach notification within 48 hours (though none have occurred)",
        "No data archived after deletion"
      ],
      "original_clause": "All documents are encrypted with AES-256. SOC 2 Type II certified. Annual third-party security audits. Immediate notification within 48 hours of any breach."
    },
    {
      "title": "User-Friendly Policy Changes",
      "type": "rights",
      "items": [
        "30 days notice before any policy changes (not 7 days)",
        "If you disagree, can delete account and get data back",
        "Data returned in format of your choice"
      ],
      "original_clause": "We notify users via email with 30 days notice before policy changes. If you disagree, you may delete your account and we'll return all your data in the format you choose."
    }
  ]
}
```

### ✅ Success Criteria
- [x] Score is 7-10 (safe)
- [x] `score_reasoning` included
- [x] Mentions key strengths: "Minimal collection", "Zero sharing", "Full control"
- [x] **5 cards total** (simpler document, fewer cards is appropriate)
- [x] No red flag card (because there are none!)
- [x] Types include: "privacy", "rights", "security"
- [x] Oneliner is positive but honest ("refreshingly honest")
- [x] Acknowledges "no data has been breached" as positive signal

---

## Test Case 3: Mixed Signals Document 🟡

### Sample Text (Typical SaaS)

```
PRIVACY POLICY - CloudStorage Pro

1. COLLECTION
We collect:
- Account info (name, email, phone)
- Files you upload (encrypted at rest)
- IP address, browser type, device info
- Dates and times of usage

2. ANALYTICS
We use Google Analytics to understand how users interact with our 
service. Google receives your IP address and user ID.

3. SUPPORT
Shared with Zendesk customer support platform for responding to 
inquiries. Conversations stored for 1 year then deleted.

4. BILLING
Payment processor (Stripe) handles billing. Your credit card is NOT 
stored by us.

5. AUTO-RENEWAL
If you have a subscription, it auto-renews monthly. You can cancel 
anytime in Account Settings. We send reminder emails 7 days before 
renewal.

6. DELETION
You can delete files anytime. Account deletion takes 30 days to 
process. During deletion window, account can be restored by logging 
in (then must delete again).

7. DATA RETENTION
Files deleted immediately upon deletion request. Account metadata 
kept for 6 months for "business analytics and fraud prevention."

8. THIRD PARTIES
We may share information with "business partners" as needed to 
operate the service.

9. POLICY CHANGES
We may update policy anytime. Updates take effect after 14 days from 
email notice. Opt-in to accept new terms required for continued use.
```

### Expected Output

```json
{
  "oneliner": "Your files are safe, billing is straightforward, but vague 'partner' sharing and metadata retention are concerns.",
  "score": 6,
  "verdict": "warn",
  "score_reasoning": "Data collection moderate (40%: +5). Vague third-party sharing with 'business partners' (30%: -2). Good user control but 30-day deletion recovery window (20%: +5). No binding arbitration but unclear metadata retention (10%: -1). Total: 4.8 → 5. Rounding up to 6 due to strong encryption and clear cancellation. (warn).",
  "sections": [
    {
      "title": "Data Collection: Moderate",
      "type": "privacy",
      "items": [
        "Collects account info, files (encrypted), IP, browser, usage timestamps",
        "Google Analytics sees your IP and user ID",
        "Files encrypted at rest but metadata not fully encrypted"
      ],
      "original_clause": "We collect account info (name, email, phone), files you upload (encrypted), IP address, browser type, and dates/times of usage."
    },
    {
      "title": "Vague 'Business Partner' Sharing",
      "type": "warning",
      "items": [
        "Says data shared with 'business partners' but doesn't specify who",
        "Could include: Zendesk (support), Google (analytics), Stripe (billing), others unclear",
        "No granular consent—agree to all sharing or can't use service"
      ],
      "original_clause": "We may share information with 'business partners' as needed to operate the service."
    },
    {
      "title": "Metadata Retention Concern",
      "type": "privacy",
      "items": [
        "Files deleted immediately upon request (good)",
        "But account metadata kept for 6 months for 'business analytics'",
        "6 months is longer than most comparable services"
      ],
      "original_clause": "Account metadata kept for 6 months for 'business analytics and fraud prevention.'"
    },
    {
      "title": "Slow Account Deletion",
      "type": "rights",
      "items": [
        "Account deletion takes 30 days (slower than industry standard 24h)",
        "Account can be restored during 30-day window by logging in",
        "Requires re-deleting if accidentally restored"
      ],
      "original_clause": "Account deletion takes 30 days to process. During deletion window, account can be restored by logging in."
    },
    {
      "title": "Clear Billing & Cancellation",
      "type": "billing",
      "items": [
        "Auto-renewal clear: monthly subscription with reminder emails 7 days before",
        "Can cancel anytime in Account Settings (straightforward)",
        "Credit card not stored by company (handled by Stripe)"
      ],
      "original_clause": "Auto-renews monthly. You can cancel anytime in Account Settings. Reminder emails sent 7 days before renewal."
    }
  ]
}
```

### ✅ Success Criteria
- [x] Score is 4-6 (warn) — mixed signals
- [x] `score_reasoning` explains the balance of good and bad
- [x] **5 cards total** — balanced mix of positives and concerns
- [x] Identifies vague terms ("business partners") as a problem
- [x] Acknowledges strengths (clear billing, good encryption) alongside concerns
- [x] Types include: "privacy", "warning", "rights", "billing"
- [x] Oneliner is balanced: "safe but concerns"

---

## Troubleshooting Common Issues

### Problem: Score is wrong (too high or too low)

**Solution:**
1. Check the `score_reasoning` field — does the calculation make sense?
2. Look at which factors triggered the adjustment
3. If a factor is misjudged, adjust the prompt weights (currently 40/30/20/10)

### Problem: Missing cards

**Solution:**
1. Are critical red flags being skipped? Add reminder to prompt: "If [X found], MUST create card"
2. Check if document length exceeds 12,000 characters (gets truncated)
3. Increase `max_tokens` if output is being cut off

### Problem: Cards are too generic

**Solution:**
1. Add examples to prompt: "Instead of 'data shared', say 'your location shared with 40+ advertisers'"
2. Require citations: "If claiming [fact], quote the exact clause"
3. Add instruction: "Be specific with numbers, not vague"

### Problem: Oneliner is boring

**Solution:**
1. Remind prompt: "Be direct and slightly alarming if warranted"
2. Add examples: "Good: 'You can't sue and your emails are scanned.' Bad: 'Terms apply'."
3. Ask for 15-20 words, not 10

---

## Deployment Checklist

Before deploying the refined prompt:

- [ ] Test with Test Case 1 (FreeEmail) → Score 2-3, 6 cards
- [ ] Test with Test Case 2 (NotetakingApp) → Score 8-9, 4-5 cards  
- [ ] Test with Test Case 3 (CloudStorage) → Score 5-6, 5 cards
- [ ] Check `score_reasoning` displays in UI
- [ ] Verify all original_clause fields are present
- [ ] Confirm no generic "company complies with law" cards appear
- [ ] Test API error handling (invalid API key, timeout, etc.)
- [ ] Monitor API costs (2500 tokens vs 1500 previous)

---

## Additional Test Cases

### For Privacy Mode Only:
Paste a privacy policy (without TOS) and select "Privacy focus" mode. Should focus on:
- Data types collected
- Third-party sharing
- Tracking & cookies
- Consent mechanisms

### For Rights Mode Only:
Paste a TOS (without privacy policy) and select "Your rights" mode. Should focus on:
- Account deletion process
- Data export/portability
- Cancellation policy
- Feature restrictions

### For Risks Mode Only:
Paste a lengthy TOS and select "Red flags only" mode. Should focus on:
- Arbitration clauses
- Auto-renewal traps
- Content ownership grabs
- Binding clauses

---

## Success Metrics

After deploying, measure:

1. **Score Consistency**: Run same document 3x, scores should be within ±1
2. **Card Relevance**: Users should find 80%+ of cards useful
3. **Reasoning Clarity**: Users should understand WHY the score was given
4. **Coverage**: Document should have 3-6 cards (not 1, not 8)
5. **Specificity**: Cards should mention numbers, not vague terms

