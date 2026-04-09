# Quick Start Guide - LegalLens (5 Minutes)

## Step 1: Install Dependencies (2 minutes)

```bash
npm install
```

This downloads all required packages (React, Vite, Tailwind, etc.)

---

## Step 2: Get API Key (1 minute)

Go to: **https://console.sarvam.ai/**

1. Sign up (or log in)
2. Create an API key
3. Copy your key

---

## Step 3: Configure API Key (1 minute)

```bash
# Create .env file from template
cp .env.example .env

# Edit .env and add your key
# VITE_SARVAM_KEY=your_key_here
```

**On Mac/Linux:** Use any text editor (nano, vim, VS Code)
**On Windows:** Edit with Notepad

---

## Step 4: Run the App (1 minute)

```bash
npm run dev
```

You'll see:
```
VITE v4.3.9 ready in xxx ms

➜ Local: http://localhost:5173/
```

**Open http://localhost:5173 in your browser**

---

## Step 5: Test It (Your First Analysis)

### Option A: Quick Test
1. Copy text from `tests/sample-documents/test-case-2-notion-privacy.txt`
2. Paste into the "Paste text" tab
3. Select "Full summary" mode
4. Click "Analyze this document"
5. See the score and findings!

### Option B: Real Document
1. Find any Terms of Service or Privacy Policy
2. Paste it into LegalLens
3. Click "Analyze this document"
4. Review the trust score and cards

---

## What You'll See

### Trust Score
```
8
out of 10

🟢 Trust score — Mostly fair
[===========--------]
Dangerous        Trustworthy

Weak privacy: data collection limited (40%). 
No third-party sharing (30%). Full user control (20%). 
No red flags (10%). Score: 8 (safe).
```

### Cards (2-8 findings)
```
CARD 1: Minimal Data Collection
Type: Privacy
• Only collects: email, name, usage stats
• Not collected: location, behavior, device ID
• No automatic profiling

[Show original legal text]
```

---

## Next Steps

After your first analysis:

1. **Try Different Modes**
   - "Privacy focus" — Deep dive into data practices
   - "Your rights" — What you can do (delete, export, cancel)
   - "Red flags only" — Dark patterns and dangerous clauses

2. **Test with Sample Documents**
   - `test-case-1-free-email.txt` → Expect score 2-3 (danger)
   - `test-case-2-notion-privacy.txt` → Expect score 8-9 (safe)
   - `test-case-3-cloudstorage-mixed.txt` → Expect score 5-6 (warn)

3. **Read the Docs**
   - `docs/PROMPT_REFINEMENT_GUIDE.md` — How scoring works
   - `docs/EXAMPLE_ANALYSES.md` — Before/after examples
   - `docs/TESTING_GUIDE.md` — Validation tips

---

## Troubleshooting

### "Port 5173 already in use"
```bash
npm run dev -- --port 5174
```

### "VITE_SARVAM_KEY is not set"
1. Make sure `.env` file exists (not `.env.example`)
2. Add your API key to `.env`
3. Save the file
4. Restart dev server (`Ctrl+C`, then `npm run dev`)

### "Could not extract text from PDF"
- PDF might be scanned (image-based)
- Try uploading a different file or paste the text directly

### API Error
- Check your internet connection
- Verify your API key is correct
- Check Sarvam API status: https://console.sarvam.ai/

---

## Tips

✅ **Best Documents to Test:**
- Privacy Policy (~3000 words) ← Good length
- Terms of Service (~5000 words) ← Good length
- EULA (~2000 words) ← Good length

✅ **Common Findings:**
- Look for "binding arbitration" (red flag)
- Look for "auto-renewal" (billing concern)
- Look for "third-party sharing" (privacy concern)

✅ **Share Results:**
Click "Share summary" button to get a shareable link
Send to friends to show them the analysis

---

## You're Ready!

Your LegalLens is now running. Start by:

1. Pasting a legal document
2. Selecting an analysis mode
3. Clicking "Analyze this document"
4. Reviewing the trust score and findings

**Happy analyzing!** 🚀

For more help, see:
- [README.md](README.md) — Full project overview
- [TESTING_GUIDE.md](docs/TESTING_GUIDE.md) — Validation
- [TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md) — Issues
