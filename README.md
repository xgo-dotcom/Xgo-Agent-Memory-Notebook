# Xgo Agent Memory Notebook v1000.0

Original educational local notebook for designing AI-agent memory: add memory entries (fact / preference / decision / task) with tags, importance 1–5 and an expiry/review date, search and filter them, run a stale-entry finder, then summarise and export a markdown context pack plus a JSON backup. Entries are stored in localStorage on this device/browser.

## How to use — step by step
1. Open `index.html` (preview link first — nothing goes live until moelzy approves).
2. In Add, write one clear memory per entry: title, type, importance, tags, review date and a sentence or two of detail. Or tap **Load sample entries** to try it straight away (one sample is deliberately stale).
3. In Entries, search by words and filter by type/importance; load an entry to edit it, or delete it (delete asks for confirmation).
4. In Review, tap **Find stale entries** to see entries whose review date passed (or untouched 90+ days with no review date), plus a notebook summary. Update, re-date or delete stale entries.
5. In Data, **Build context pack**, then copy it or **Export .md**, and paste it into your AI chat or agent yourself. **Export JSON** for a backup; import a JSON backup to restore.
6. In Guide, read the picture guide and memory-types diagram, try the quiz, and tick off the notebook checklist.

## Honest limits
- **Local notebook only:** this app does not connect to any AI or agent, has no cloud sync, no account, no tracking and no network calls in the page. It cannot make an AI remember anything by itself — you copy the exported context pack and paste it where you want it used, and whether that service keeps or uses it is up to that service.
- **Never store passwords or secrets here.** No passwords, API keys, tokens, private keys, seed phrases, card numbers or recovery codes. The app warns and blocks obvious secret patterns (for example a password or API key written with an equals sign, bearer tokens, private-key blocks and common key shapes) when saving and importing, but no pattern list catches every disguised secret — keep secrets in a proper password manager.
- Entries stay in localStorage on this device/browser; anyone with this unlocked device/browser profile may read them, and clearing browser/site data can delete them, so export a JSON backup.
- Stale flags are simple date rules (review date passed, or no review date and untouched over 90 days; due soon = review within 14 days), not a judgement that a memory is wrong.
- Single-file app, phone-first, left scrolling spacey 3D nebula icon rail, dark terminal style. Works offline once opened.
- Preview before going live: moelzy checks the local `index.html` preview first; nothing is published, pushed to GitHub or offered by subscription until he approves.

## Price
Subscription A$20/month. By Joel Garland / Xgo.

## Permission to code
Ask first: open an issue, pull request only, at least one approval from moelzy, moelzy merges himself. All Rights Reserved.

## Tests
Run `node test.js` (structural checks plus pure-logic checks extracted between the LOGIC markers).

## Style + picture guide
- Big transparent 3D realistic icon (`icon.webp`, AI-generated illustration) behind the title writing, embedded as favicon and watermark, spacey 3D icon buttons, smaller clearer font (15.5px, 15px on phone).
- Labelled SVG picture diagram in Guide, "How it works — picture guide": Add entries → Tag & rate → Review stale → Export pack, with an honest caption (local notebook only, no AI connection, no cloud sync), plus a memory-types diagram (fact / preference / decision / task).

## 👑 Subscribe — A$20/month (Stripe or PayPal, subscription only)

- **Subscribe with Stripe — A$20/month:** live now — [subscribe safely on Stripe](https://buy.stripe.com/7sY14nbvdgUp8IebJM33W00) (pay only on Stripe checkout).
- **Subscribe with PayPal — A$20/month:** checkout being set up by the owner (not live yet, no payment taken here).
- Subscription only — no one-off purchase. Software package + app included; cancel any time with Stripe (or PayPal once live).
- Pay only on Stripe or PayPal checkout — never by bank transfer, gift card or code. No card details are entered in this app.
- PayPal subscription checkout is still being set up by the owner; the Stripe link above is the live checkout. Owner bank/tax setup stays inside Stripe/PayPal only — never in chat or this repo.

## Add to your phone Home Screen

Open this package's `index.html` in your phone browser, then use **Add to Home Screen** (iPhone Safari: Share button; Android Chrome: browser menu) to keep an Xgo shortcut with the rest of your apps. This is a browser shortcut, not an App Store or Google Play install: it opens the same page, needs the file or hosted page to stay where it is, and does not change the honest demo/starter limits above. It never asks for your password, card details or one-time codes.

## Files (18 top-level entries)

`.editorconfig` · `.gitattributes` · `.github` · `.gitignore` · `404.html` · `BRANCH-PROTECTION.md` · `CHANGELOG.md` · `CODE_OF_CONDUCT.md` · `CODEOWNERS` · `CONTRIBUTING.md` · `icon.webp` · `index.html` · `LICENSE` · `PRIVACY.md` · `README.md` · `SECURITY.md` · `SUPPORT.md` · `test.js`

The app/demo files are the starting point; the support, privacy, security, licence, changelog and GitHub permission files explain the honest demo/starter limits and how to get help. Ask first / pull request only / only moelzy merges; never send passwords, card details or one-time codes. Where a subscription is shown, pay only through the official Stripe checkout link in this README (PayPal only once the owner confirms it is live).

## Support and help

For support or help with this package, contact Xgo through the place you bought or downloaded it from, and say which package and version (v1000.0) you are using and what happened. Never send your password, card details or one-time codes to anyone — Xgo will never ask for them. Payment help and cancellations are handled safely inside Stripe (or PayPal once live) through the checkout link in the app where shown, not by bank transfer, gift card or code. Code changes are ask-first and pull-request only, need moelzy's approval, and only moelzy merges.

## Support

See `SUPPORT.md` for how to get help, the honest demo/starter limits, and the permission-only contribution rules (ask first, pull request only, only moelzy merges).

See `PRIVACY.md` for what stays on your device, the external checkout/link rules, and the honest demo/starter limits (ask first, pull request only, only moelzy merges).


## Package picture

Xgo Agent Memory Notebook uses the Xgo realistic professional v4 picture (deep navy/gold, adult presentation, no cartoon/kid look), embedded as the hero/guide picture in `index.html`. Image: AI-generated realistic picture — not a photograph. Honest limits: Demo / starter limits apply — see package page.
