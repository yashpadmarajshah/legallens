# LegalLens - AI-Powered Legal Document Analyzer

**Understand Terms of Service and Privacy Policies in plain English.**

LegalLens is a React web application that uses AI (Sarvam AI) to analyze legal documents and break them down into easy-to-understand summaries with trust scores and risk flags.

![Status](https://img.shields.io/badge/status-production%20ready-green)
![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

---

## Features

✨ **Smart Analysis**
- 📋 Paste text, upload files (PDF, DOCX, TXT), or provide a URL
- 🤖 AI-powered analysis using Sarvam 30B model
- 🎯 4 analysis modes: Full summary, Privacy focus, Your rights, Red flags only

📊 **Trust Scoring**
- 🔴 1-10 trust score with clear reasoning
- 🟡 Color-coded verdict: Danger (red), Mixed (yellow), Safe (green)
- 💡 Transparent scoring explanation (NEW!)

🔍 **Detailed Findings**
- 📌 2-8 smart cards (adapts to document complexity)
- 🚩 Critical red flags prioritized first
- 📝 Original clause citations for verification
- 💬 Plain English explanations (no legal jargon)

🔗 **Sharing**
- 📤 Shareable links with compressed results
- 💾 No server storage (all data client-side)
- 🔐 Secure URL-based sharing

---

## Quick Start (5 Minutes)

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up API Key
```bash
# Copy the template
cp .env.example .env

# Edit .env and add your Sarvam API key
# VITE_SARVAM_KEY=your_key_here
```

Get a free API key: https://console.sarvam.ai/

### 3. Run Locally
```bash
npm run dev
```

Open http://localhost:5173 in your browser.

### 4. Test It
1. Go to "Paste text" tab
2. Copy and paste a privacy policy (sample documents in `tests/sample-documents/`)
3. Select "Full summary" mode
4. Click "Analyze this document"
5. See the trust score and findings!

---

## What's New in This Version?

### Refined Prompt (v1.0)
✅ **Explicit trust score formula** with 40/30/20/10 weighting
✅ **Score reasoning shown to users** (transparency)
✅ **2-8 smart cards** (was rigid 5 cards)
✅ **Detailed mode instructions** (5-10 lines each)
✅ **Red flags prioritized first**
✅ **Higher token budget** (1500 → 2500) for better reasoning

See [REFINEMENT_SUMMARY.md](docs/REFINEMENT_SUMMARY.md) for details.

---

## Documentation

| Document | Purpose | Read Time |
|----------|---------|-----------|
| [QUICK_START.md](docs/QUICK_START.md) | 5-minute setup | 5 min |
| [INSTALLATION.md](docs/INSTALLATION.md) | Detailed setup guide | 15 min |
| [PROMPT_REFINEMENT_GUIDE.md](docs/PROMPT_REFINEMENT_GUIDE.md) | How scoring works | 15 min |
| [EXAMPLE_ANALYSES.md](docs/EXAMPLE_ANALYSES.md) | Real before/after examples | 20 min |
| [TESTING_GUIDE.md](docs/TESTING_GUIDE.md) | How to validate | 25 min |
| [DEPLOYMENT.md](docs/DEPLOYMENT.md) | Production setup | 20 min |
| [TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md) | Common issues | 10 min |

---

## Project Structure

```
legallens-complete/
├── src/
│   ├── App.jsx                    # Main app component
│   ├── main.jsx                   # React entry point
│   ├── index.css                  # Styling (Tailwind)
│   ├── components/
│   │   ├── InputPanel.jsx         # Text input/file upload
│   │   ├── ModeSelector.jsx       # 4 analysis modes
│   │   ├── ScoreBadge.jsx         # Trust score display
│   │   ├── OneLineSummary.jsx     # One-liner summary
│   │   ├── SummaryCard.jsx        # Card component
│   │   ├── ShareButton.jsx        # Share functionality
│   │   └── SkeletonLoader.jsx     # Loading state
│   └── utils/
│       ├── sarvamApi.js           # 🔥 Refined LLM prompt
│       ├── extractText.js         # File extraction
│       └── shareLink.js           # URL compression
├── docs/                          # Documentation
├── tests/                         # Test samples
├── package.json                   # Dependencies
├── vite.config.js                 # Build config
├── .env.example                   # API key template
└── index.html                     # HTML entry point
```

---

## Technology Stack

**Frontend**
- React 18 (UI framework)
- Vite (build tool)
- Tailwind CSS (styling)
- LZ-String (URL compression)

**Backend Integration**
- Sarvam AI API (LLM analysis)
- No backend needed (client-side only)

**File Processing**
- PDF.js (PDF extraction)
- Mammoth (DOCX extraction)
- Native (TXT handling)

---

## Scoring System Explained

### Trust Score (1-10)

The score is calculated using a **weighted formula**:
- **40%**: Data collection practices
- **30%**: Data sharing & third parties
- **20%**: User control & transparency
- **10%**: Dark patterns & red flags

**Verdict Mapping:**
- 1-3 🔴 **Danger** — Serious risks, user exposed
- 4-6 🟡 **Warn** — Mixed concerns, gaps exist
- 7-10 🟢 **Safe** — Reasonable terms, user-friendly

**New Feature**: Every score includes **reasoning** explaining the decision!

Example:
```
Score: 4 (warn)
Reasoning: "Weak privacy: location tracking + no opt-out. 
User rights OK (can delete). Billing clear. Score: 4 (warn)."
```

---

## Analysis Modes

### 📋 Full Summary (Default)
Comprehensive analysis covering:
1. Data Collection & Privacy
2. Data Usage & Sharing
3. User Rights & Control
4. Billing & Cancellation
5. Red Flags & Dark Patterns

### 🔒 Privacy Focus
Deep dive into data practices:
- What data is collected?
- How is it used?
- Who has access?
- Tracking & cookies
- Opt-out options

### ✊ Your Rights
What YOU can do:
- Delete account/data
- Export information
- Opt out of ads/tracking
- Cancel subscription
- Portability options

### 🚩 Red Flags Only
Dark patterns and dangerous clauses:
- Binding arbitration
- Auto-renewal traps
- Hidden fees
- Content ownership grabs
- Unilateral changes

---

## API Setup

### Get a Sarvam AI API Key

1. Visit https://console.sarvam.ai/
2. Sign up (free tier available)
3. Create an API key
4. Add to `.env` file:
   ```
   VITE_SARVAM_KEY=your_key_here
   ```

### Rate Limits
- Free tier: ~100 requests/month
- Paid tier: Scales with plan

Cost is minimal—legal documents average 2000-3000 tokens per analysis.

---

## Development

### Local Development
```bash
npm run dev
```
Server runs at http://localhost:5173

### Build for Production
```bash
npm run build
```
Output in `dist/` folder

### Test with Sample Documents
```bash
# See expected behavior
cd tests/sample-documents/
# Use files in this folder with the app
```

---

## Testing

### Run a Quick Test

1. Copy sample document from `tests/sample-documents/`
2. Paste into the app
3. Select "Full summary" mode
4. Click "Analyze this document"
5. Check trust score and cards

**Expected Outputs:**
- Test Case 1 (Free Email): Score 2-3, 6 cards (danger)
- Test Case 2 (Notion): Score 8-9, 4-5 cards (safe)
- Test Case 3 (CloudStorage): Score 5-6, 5 cards (warn)

---

## Limitations

⚠️ **What LegalLens Does NOT Do:**
- Provide legal advice (AI is not a lawyer)
- Guarantee 100% accuracy
- Replace lawyer consultation
- Cover all possible scenarios
- Handle non-English documents

⚠️ **File Size Limits:**
- Max 12,000 characters (auto-truncated)
- PDF/DOCX extraction depends on file quality
- Scanned PDFs (image-based) won't work

---

## Troubleshooting

### Common Issues

**"VITE_SARVAM_KEY is not set"**
- Create `.env` file with your API key
- Restart dev server (`npm run dev`)

**"Could not extract text from PDF"**
- File might be scanned (image-based)
- Try pasting text instead

**"API error: 429"**
- Rate limited—wait a few minutes
- Check your API key quota

**"No sections found"**
- Document too short (min 100 chars)
- Try "Full summary" mode instead

See [TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md) for more solutions.

---

## Deployment

### Deploy to Vercel (Recommended)
```bash
npm run build
# Push to GitHub
# Connect to Vercel (auto-deploys)
```

### Deploy to Netlify
```bash
npm run build
# Drag dist/ folder to Netlify
```

### Deploy to Production Server
See [DEPLOYMENT.md](docs/DEPLOYMENT.md) for detailed instructions.

---

## Contributing

Found a bug? Have a feature idea?

1. Check [TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md)
2. Open an issue with details
3. Submit a pull request

---

## License

MIT License - See LICENSE file for details

---

## Support

- 📖 Read the docs in `/docs` folder
- 🧪 Run test cases in `/tests` folder
- 💬 Check [TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md)
- 🔗 Get API key: https://console.sarvam.ai/

---

## Credits

**Built with:**
- React & Vite
- Sarvam AI (LLM)
- Tailwind CSS

**Made for:** Cloud Computing course · SaaS project

---

**Start analyzing legal documents today!** 🚀

Open http://localhost:5173 and paste your first legal text.
