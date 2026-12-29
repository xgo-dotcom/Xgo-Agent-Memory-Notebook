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

