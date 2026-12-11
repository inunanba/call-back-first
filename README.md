# Call Back First 📞↩️

**A 3-minute AI scam drill for the whole family.** Play: https://inunanba.github.io/call-back-first/

Built for [poidh bounty #1586 — Build the best AI scam detection game](https://poidh.xyz/base/bounty/1586).

Most scam quizzes ask "scam or not?". Real life asks a harder question: **what do you do next?**
Call Back First puts 12 situations on a pretend phone and asks the player to choose an action:

| | Situation | What it teaches |
|---|---|---|
| 📞 | AI voice clone of a grandchild asking for bail money | hang up, call back on a saved number, family safe word |
| 🎥 | Deepfake CEO on a video call asking for gift cards | verify on a second channel *you* start |
| 📞 | Spoofed "bank fraud team" asking you to read a code and move savings to a "safe account" | never read out a one-time code; call the number on your card |
| 💬 | "Hi Mum, new number" money request | call the old number first |
| 💬 | $1.99 parcel "customs fee" text with a lookalike link | track only in the official app |
| 📱 | Celebrity deepfake "send crypto, get double back" livestream | nobody doubles your money |
| 💬 | Friendly stranger + AI trading platform (pig butchering) | online friend + investment tip = stop |
| 🌐 | Beeping "virus" pop-up with a support number | close it, never call |
| 💬 | A real friend's (hacked) account asking for your verification code | codes are keys to *your* account |
| ✅ | **Three real messages** (bank app alert, dentist reminder, a call you returned) | not everything is a scam: over-suspicion costs points too |

Answers score 10 (safest move), 5 (on the right track, with an explanation of what's still risky) or 0.
After every round the player sees the warning signs and the safe move in plain language.

### Made for parents and grandparents
- Big tap targets, one decision per screen, an **A+ Bigger text** toggle, no jargon.
- Ends with **3 habits** (Pause · Call back first · Never send money or codes on request) and a **family safe-word generator**.
- No sign-up, no tracking, no network calls during play. Everything is fictional: no real links or numbers.

### Score sharing with per-score Open Graph images
The end screen offers native share, X, Farcaster and copy-link. The shared link is `/s/<score>.html`, a tiny page whose `og:image`
is a pre-rendered card for that exact score (0–120 in steps of 5), then redirects to the game. So the preview in X / Farcaster / chat apps
shows the player's own score and rank, even though the whole site is static on GitHub Pages.
Regenerate the cards with `python3 tools/gen.py` (uses headless Chrome).

### Sources
Scenarios are fictional but follow patterns described in the FBI IC3 PSA
[Criminals Use Generative Artificial Intelligence to Facilitate Financial Fraud (Dec 2024)](https://www.ic3.gov/PSA/2024/PSA241203)
and the FTC's voice-clone warning ([NPR report](https://www.npr.org/2023/03/22/1165448073/voice-clones-ai-scams-ftc)).

### Files
`index.html` · `style.css` · `game.js` (game logic) · `scenarios.js` (all 12 situations, easy to translate or extend) · `og/` · `s/` · `tools/gen.py`

MIT licensed. Made by Inunanba One.
