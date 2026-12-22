# DECISIONS.md — Earp Street Park

Where `docs/PRD.md` / `docs/UIUX.md` make a statement about the site, it is
followed exactly. This file records choices the site's history has already
settled: every entry is a **transcription of an owner ruling**, quoted
verbatim from its issue of record, never authored or paraphrased by an agent.

---

> ## Record law (source of record: owner direction in chat with the site's
> owner, 2026-10-05, reproduced in AGENTS.md "Never do (record law)")
>
> `docs/DECISIONS.md` is law, and law is stated by the owner, never authored
> by an agent. Agents transcribe owner decisions; they do not make them.
> Every entry in this file carries a `Source:` line quoting the owner's
> statement verbatim, with a link to the issue (or PR comment) it came from.
> An entry without a source line is not law — it is an agent invention, and
> any QA pass may delete it on sight. Agents never author, amend, or
> supersede rulings except to transcribe an owner statement.
>
> **Append only.** An entry is superseded by a later ruling, never edited
> New rulings continue here as `B40`+, in ascending order.
> guards this file's citation space in CI: unique ascending `### B<n>`
> headings, and a `Source:` line on every entry.
>
> **Grep this file before changing copy, the flier, the form, the lot photo,
> body-text weight, or the repository's contents.** A prior ruling has very
> likely already answered the question — several of the entries below exist
> precisely because the same correction had to be made more than once.

---

## B. Seeded rulings of record

The entries below are the owner rulings from this repository's issue history.
Some carry an explicit marker of owner authority — the `AI Slop` label (the
owner's own tag for corrections to agent work) or an explicit owner-ruling
title — transcribed verbatim. Rulings recorded after B10 come from owner chat
and carry neither marker; they are recorded by owner direction. Earlier design
corrections without that marker are not recorded here; they remain visible in the issue tracker.

### B1. Four security findings are accepted risks, not defects — no branch lock, no security headers, the dev script stays deletable history, authorship stays unsigned; PR previews are KEPT and an owned domain is NOT NOW (issue #45, the owner's rulings of record; supersedes the standing "disclosed defects are repaired to zero" standard for exactly these four items; waives nothing else)

**Source:** issue #45 (owner, ruling of record), transcribed verbatim: "Four security findings from the 2026-09-28 audit of this repository are accepted without a fix. Each is recorded with the reason it was accepted, because the standing standard in this project is that a disclosed defect gets repaired to zero rather than noted. This is the first ruling the other way, so this issue exists to say why it is different — not merely that it is." — https://github.com/AlastairZeved/Earp-Street-Park/issues/45

The four accepted findings, in the ruling's own words:

1. **`main` has no lock** — "*Reason accepted:* this is a neighbourhood park site, and the owner ruled that this record may be rewritten. Making the repository public instead would have published the issue history and the owner's email address, which appears in 21 commits."
2. **The site sends no security headers** — "*Reason accepted:* nothing exploits it, and the page offers almost nothing to exploit." — carrying the ruling's standing caution, verbatim: "**Standing caution — the landmine.** If a security-header pass is ever done, do **not** add `Referrer-Policy: no-referrer` or `same-origin`. Either one stops the browser sending the `Referer` header, and Formspree's documentation states plainly that submissions will then be **marked as spam** — every real neighbour's note. `strict-origin-when-cross-origin` is the strictest setting that is safe here, and doing nothing is already equivalent to it in current browsers."
3. **The dev script is served publicly** — "*Reason accepted:* nothing in the file is worth having, and moving the site into a subfolder would rewrite the relative paths that script itself depends on. More risk than the disclosure is worth." (The script was subsequently deleted entirely by B2.)
4. **Authorship is spoofable** — "*Reason accepted:*" signing was "Considered and declined… Recorded here so the gap is on the record rather than half-defended."

The owner's follow-up comment on the same issue ruled, verbatim: "**Pull-request previews: KEPT.** Every proposed change to the site is published at its own public address (`deploy-preview-<N>--earp-street-park.netlify.app`) before it is accepted. The owner ruled to keep them: the finished page is public and always will be, so a preview only exposes an unapproved draft, and the preview is how a change gets looked at before it is accepted." and "**A domain of the owner's own: NOT NOW.** … Deferred rather than dismissed: the lot is early and nothing is public-facing yet."

**The record.** Closed with no code change. The audit trail the ruling cites lives in issues #43 (findings) and #44 (Actions).

### B2. No `.py` files in this repository — `check_plan_titles.py` deleted (issue #54, owner ruling)

**Source:** issue #54 (owner ruling), transcribed verbatim: "`check_plan_titles.py` is a 19 KB playwright test harness (binds [IP_ADDRESS], serves `index.html` to a headless browser, asserts layout laws for #43–#50). Owner ruling, chat 2026-09-29: the repo gets no `.py` file — delete it." — https://github.com/AlastairZeved/Earp-Street-Park/issues/54

**The record.** Merged via PR #55 (`3a6d655`), leaving `index.html` as the only tracked file on `main` at the time. The ruling's own acceptance criteria: "`check_plan_titles.py` absent from `origin/main`"; "Tracked tree = `index.html` only"; "Zero references to `check_plan_titles` anywhere in the repo."

### B3. The plan sheet's header reads "WHAT WE'RE ON THE HUNT FOR", not "WHAT IT NEEDS", and the People section is deleted (issue #68, AI Slop correction)

**Source:** issue #68 (owner, AI Slop label), transcribed verbatim: "1. Replace the header title "WHAT IT NEEDS" with the title "WHAT WE'RE ON THE HUNT FOR" 2. Delete the entire section "People / If anyone wants to help out, I'll put together a day we can all go out and clean up the debris, weed the perimeter, maybe plant some things, maybe work on the table and benches, just let me know! I'd be grateful for any help - it's a big lot!"" — https://github.com/AlastairZeved/Earp-Street-Park/issues/68

**The record.** Merged via PR #72 (`08f2422`), verified by grep on the new tip: the new title present, `What it needs` absent, the People `<li>` and its paragraph gone, the Materials `<li>` intact at that time.

### B4. The submit button reads "Send", not "Share your story about this old lot!" (issue #69, AI Slop correction)

**Source:** issue #69 (owner, AI Slop label), transcribed verbatim: "Change the button's title in the formspree form from "Share your story about this old lot!" to "Send"" — https://github.com/AlastairZeved/Earp-Street-Park/issues/69

**The record.** Merged via PR #72 (`08f2422`), verified by grep: `>Send<` present, the old label absent, form action / honeypot / fields untouched.

### B5. The "Come Say Hi!" section IS a flier — the same paper sheet as every other flier: paper background, taped up, "Come Say Hi!" anchored to the left; the section is the sheet, not a title chip (issue #70, AI Slop correction, the design ruling of record)

**Source:** issue #70 (owner, AI Slop label), transcribed verbatim: "I've instructed this three times, make the "Come Say Hi!" section a flier in the bottom right corner. It should have paper background, taped up, with "Come Say Hi!" anchored to the left." And the owner's acceptance frame, verbatim: "every other flier renders in dark mode perfectly fine. "Come Say Hi!" is the only "flier" that's different than the rest???" — https://github.com/AlastairZeved/Earp-Street-Park/issues/70

The issue's own words on what carries authority: "Both sentences are the law; everything below is scaffolding that exists only to make them checkable." The checkable spec in the issue pins: the sheet surface (`var(--paper)`, the `.note` shadow `0 8px 20px rgba(0,0,0,.4)`, the week sheet's −0.5° tilt, `text-align: left`), the two tape strips reusing `.note::before/::after`'s values verbatim (5.5rem × 1.7rem, `rgba(236,227,199,.78)`, −4°/+3°, top −0.8rem; phone 4.6rem × 1.5rem at −0.65rem), the chip deleted from the title, the passage printing in `var(--ink)` with no text-shadow, the width taken from the plan sheet's own column (23.2%), the plan sheet's height reserve (150px), the phone seam (22px), and the retirement of the dark-only fence ruling. Its forbidden fixes: any `--paper` change or dark-mode paper override for this block; "just add tape" to the chip; moving the placement (#63 pin and #46 grid-area stand).

**The record.** Merged via PR #72 (`08f2422`); the owner's closing comment verifies all 8 clauses by grep on the new tip, "No token changed, no new dark-mode paper value added." The shipped `.head-lines` comment records the standing convention: "the flier carries the same two tape strips as every other sheet — .note's own values, verbatim (no invented texture)."

### B6. The story field shows three visible lines with a scrollbar beyond that, and the freed height goes to the lot photo (issue #81, AI Slop correction)

**Source:** issue #81 (owner, AI Slop label), transcribed verbatim: "1. Reduce the vertical size of the "What's on your mind?" section of the form so it allows for three lines of visible text. If a user writes more than 3 lines, a scrollbar should handle viewing the additional lines - but only if more than 3 lines of text are input. 2. Give that vertical space back to the image of the park and make an on-brand frame for the left and right sides of the image so it's not just white space." — https://github.com/AlastairZeved/Earp-Street-Park/issues/81

**The record.** Merged via PR #83. The shipped CSS carries the height accounting as a token: `--stories-block: 18rem` ("#75 convention, re-measured for #81… 18rem holds clearance") with the desktop textarea at `min-height: 4rem` (three visible lines). Note: the "on-brand frame" clause was subsequently narrowed by B8 — the owner rejected the red-line frame that was shipped for it and ruled the white space stays.

### B7. The plan sheet is the checkbox list alone — no intro statement, no materials list (issue #82, AI Slop correction)

**Source:** issue #82 (owner, AI Slop label), transcribed verbatim: "1. Delete the text statement from the "What We'd Like To Do" section entirely: "A fence, a sign, new boards, trees in the planters — and the people and materials to make it happen." The section should only have the checkbox style list once complete. Do not try to save the statement or reimplement its text somewhere; delete it. 2. Delete the entire section that reads: "What we're on the hunt for … Materials … Pressure treated lumber … Paint and paint brushes (no specific color, we'll take what we can get and make it work!) … Wood pallets … Bollard caps" 3. Once both are deleted, only the current checkbox style list should be remaining. No materials list, no intro statement; they should both be deleted entirely." — https://github.com/AlastairZeved/Earp-Street-Park/issues/82

**The record.** Merged via PR #85 — the intro statement and the materials list removed; the `.punch` checkbox list is what remains. (This supersedes the materials-list retention noted in B3's record; the `.need`/`.materials` CSS left behind by it is dormant — declared, with no markup using it.)

### B8. No red line borders on the lot photo — the white space lives (issue #84, AI Slop correction)

**Source:** issue #84 (owner, AI Slop label), transcribed verbatim: "There are 2 red lines bordering the image. Remove them. I instructed designing a frame for the image to fill the white space and instead got 2 red lines. Just remove the red lines and let the white space live." — https://github.com/AlastairZeved/Earp-Street-Park/issues/84

**The record.** Merged via PR #87 — the red border lines removed from the photo mat. The mat is the plain `#fffdf6` print surface with its shadow; no invented frame treatment stands in for one.

### B9. Body text is plain weight — paragraphs, lists, fine print; headers and titles stay bold (issue #86, AI Slop correction)

**Source:** issue #86 (owner, AI Slop label), transcribed verbatim: "Headers and Titles are bold which is the correct formatting, but the paragraphs and lists text should not be bolded. Remove the bold from all body text - leave the headers and titles alone." — https://github.com/AlastairZeved/Earp-Street-Park/issues/86

**The record.** Merged via PR #88. Shipped as one grouped rule, `font-weight: 400` on `.entry p, .note-face, .punch li, .need li, .need .materials li, .archive-head, .fine`, with the CSS comment "#86: body text — paragraphs, list descriptions, fine print — plain weight". Bold remains only where it was already correct: entry dates (`--font-stub`, 700), the Send button (700), and headings. `docs/UIUX.md` §3 records the resulting weight map as the rendering authority.

### B10. The site deploys from the `deploy` branch on Netlify, not from `main` — `main` stays the working branch, promotion to `deploy` is manual once deploy-ready, and the GitHub Pages workflow is removed (issue #89, the owner's rulings of record; supersedes the "deploys from `main` / a merge IS a publish" discipline and the pages.yml deploy)

**Source:** issue #89 (owner), transcribed verbatim: "Netlify will listen for deploy branch updates, not main. Main is still main branch to be worked on, but must be promoted to deploy once deploy-ready manually." And the owner's follow-up rulings in chat, 2026-10-05, verbatim: "Remove pages.yml in this PR (Netlify is now the production host)" and "Deploy branch + docs update with documented `git push origin main:deploy`." — https://github.com/AlastairZeved/Earp-Street-Park/issues/89

**The record.** Opened as PR #91 (merge pending owner review). `.github/workflows/pages.yml` deleted — GitHub Pages no longer publishes the site; Netlify is the production host, and its production branch is the `deploy` branch (the branch setting itself lives in the Netlify dashboard). The `deploy` branch is created at the tip of `main`. Promotion is the documented fast-forward `git push origin main:deploy`. The "a merge IS a publish" wording in AGENTS.md and docs/PRD.md §6 is superseded accordingly; B1's PR previews remain KEPT.

### B11. The header hero paragraph is replaced entirely with the owner's new copy (issue #94)

**Source:** issue #94 (owner), transcribed verbatim: "In the header, we're replacing this paragraph entirely … And instead will use this copy: 'Hey, we're Rob and Brian. We've been on the block a few years and we try to keep the the old park on our block clean, whether it's picking up trash, weeding, or trying to get 311 to pick up the darn mattresses. We love this park and we love that our little block has a place like this for kids to play, so we'd like to pitch in a little more. This page is what we're working on, what we're hoping to do, and what materials we're on the hunt for to get it done. If you have suggestions, ideas, or wanna help us out, feel free to give us a shout if you see us or drop us a message with the form on this page (we're still itching to learn the history of those cement planters!).'" And the owner's follow-up ruling in chat, 2026-10-05, verbatim: "it should read \"we try to keep this old park\"" — https://github.com/AlastairZeved/Earp-Street-Park/issues/94

**The record.** Opened as PR #95 (merge pending owner review). Only the text inside `.hero-line` is replaced; the class, the pinned `0.85rem`/weight-400 treatment (UIUX §3), and the `STUB:hero-line` comment above it are untouched. The issue body's literal "keep the the old park" is superseded by the in-chat ruling to "keep this old park", quoted above.

### B12. Entry dates go plain weight — bold remains only on titles, headers, and the Send button (issue #93; supersedes B9's entry-date exception)

**Source:** issue #93 (owner, AI Slop label), transcribed verbatim: "No bolded body text, just normal weight text. The only text that should be bolded are titles and headers. Nothing else." And the owner's follow-up rulings in chat, 2026-10-05, verbatim: "Button stays bold, dates go plain." — https://github.com/AlastairZeved/Earp-Street-Park/issues/93

**The record.** Opened as PR #97 (merge pending owner review). `.entry-date` drops from 700 to 400 — B9's exception for entry dates is superseded; they are body text, not titles or headers. The Send button keeps its 700 weight per the owner's in-chat ruling above. Headers, titles, and the B9 grouped body-weight-400 rule are untouched. `docs/UIUX.md` §3 records the resulting weight map as the rendering authority. `test/tokens.js`'s date assertion is rewritten deliberately: it previously pinned `.entry-date` at 700 (B9) and now pins it at 400 (B12).

### B13. The lot photo and the stories form re-scale: the photo takes ~70-80% of the middle pane vertically and the form the bottom 20-30%, the photo widens to ~55-60%, and the form's chrome compacts to its measured minimum (issue #92, AI Slop correction; supersedes #81's proportions)

**Source:** issue #92 (owner, AI Slop label), transcribed verbatim: "Again, fix the scaling so that the image of the lot is 70-80% of any desktop viewport and the form is the bottom 20-30% of the viewport." And the owner's follow-up rulings in chat, 2026-10-05, verbatim: "Huh? Something is lost in translation. Not like the entire viewport, the viewport of its middle pane as its width already is today. 70-80% vertically." plus the owner's chat choices to "Compact the form's internal chrome (padding, heading, Send spacing) to its measured minimum and re-derive --stories-block from that measurement" and "Also widen the photo (~55-60%) so the enlarged print fills more of the board" — https://github.com/AlastairZeved/Earp-Street-Park/issues/92

**The record.** Opened as PR pending owner review. The center column widens 49% -> 52.5% (bounded by the week sheet's right edge at 21.7% and the plan sheet's column at 78.2%; the side sheets narrow to 20.5% / 20.6% to yield it, the flier shares the plan column and its headroom clamp is re-derived for the 20.6% wrap). The form's chrome compacts one space-step (form padding/margins --space-3 -> --space-2, .field-row--send gap --space-2); inputs, the B6 4rem textarea floor, the #74 Send row, and the sheet species are untouched. --stories-block re-measured to 19.25rem (the sheet prints 308px flat across desktop widths). Measured outcome at the issue's 1247x956 viewport: photo pane 55.3% of the middle pane's vertical space, stories sheet 40.6% — the 70-80/20-30 target is NOT fully met, because the form's no-scroll, first-paint floor (B6/#56) plus its family title/padding put its minimum at ~300px, which cannot shrink below ~40% of the pane at common desktop heights; the numbers are recorded here so the owner can rule on which law gives (textarea floor, title, or pinned arrangement) if the split must go lower.

**Correction addendum (chat, 2026-10-15):** The record says "Opened as PR pending owner review" without a number. Merged via PR #98.

### B14. Favicons: a picnic bench drawn in the site's browns, implemented in the codebase (issue #99)

**Source:** issue #99 (owner), transcribed verbatim: "Make favicons of a picnic bench, using the same browns from the site as the color scheme, and implement them in the codebase." — https://github.com/AlastairZeved/Earp-Street-Park/issues/99

**The record.** Shipped as PR pending owner review. The favicon is one inline
SVG data URI on `<link rel="icon">` in `index.html` — no new files, no new
file types, the repo stays a single self-contained page. The drawing is a
picnic bench side profile: paper-toned rounded square behind, the tabletop
and seat plank in `--fence` with the seat overhanging the legs, the legs in
`--rust` (UIUX §9). The SVG carries a `prefers-color-scheme: dark` media
query applying the §2.2 remaps (`--paper #3a3329`, `--rust #dd8a4a`), with
the planks taking the dark `--ink-faded` tan `#b5ac9b` — the dark `--fence`
value measured too close to the dark paper to survive 16px. The SVG ships
The SVG ships only hexes the tokens already declare.

**Correction addendum (chat, 2026-10-15):** The record says "Shipped as PR pending owner review" without a number. Merged via PR #100.

### B15. The panes re-derive: the left and right panes are equally sized, the middle pane is the larger pane and centered between them (issue #102, the owner's ruling of record)

**Source:** issue #102, the owner's ruling of record, and the owner's chat
sentence of 2026-10-06, transcribed verbatim: "the left and right panes
should be equally sized. the middle pane is the larger pane and centered
between them" — https://github.com/AlastairZeved/Earp-Street-Park/issues/102

**The record.** The pins are re-derived within the layout law, not bypassed
(the issue's own ruling comment: the layout law, UIUX §5.1 / B13 percentages,
is not bypassed — the pins are re-derived within it). The board derives from
symmetric 1.2% outer margins, equal side panes of 20.5% each, 0.3% fence air
each side, and the middle pane larger and centered: `.note--week` stays
`left 1.2% / width 20.5%`; the middle column (`.window` and `.note--stories`
together) moves to `left 22% / width 56%`; `.note--plan` moves to
`left 78.3% / width 20.5%` (equal to the week sheet's width); `.head-lines`
keeps the plan sheet's own column at 20.5%. The middle pane's 56% width
keeps B13's recorded ~55-60% and PR #104's shipped pane; the middle column
centers at exactly 50% of the field (measured 50.00% at 761/1000/1220/1440
vw). The plan sheet's flier headroom clamp is re-derived for the 0.1%-narrower
column: the flier's wrap (299px at 761vw … 174px at 1440vw) is 19px taller at
761vw than the #92 measurement, so the reserve rises to
`clamp(194px, 488px - 19.2vw, 342px)` — the same clearance `main` held (the
761-band overlap itself pre-exists on main, issue #78's band; not this
ruling's scope). Derived numbers here are agent-derived from the
owner-confirmed chat choices (middle 56%, sides 20.5% each, gaps 0.3%); the
ruling's own words above are the owner's.

### B16. A CSP ships as a Netlify `_headers` file — the first security-header change; B1's "no security headers" acceptance is superseded for headers only, the Referrer-Policy landmine is respected, and the issue's JS/sanitization items are ruled not-applicable (issue #105, the owner's rulings of record)

**Source:** issue #105 (owner, ruling of record, delivered in the owner's session chat 2026-10-06 in answer to the measured conflicts presented there), transcribed verbatim: "Add _headers with the strong CSP above (supersedes B1's no-headers acceptance, transcribed as B16)"; on the issue's "prefer external .js files" item: "Rule it not-applicable — keep zero-JS law untouched"; on the issue's "sanitize/encode user-supplied content" item: "Rule it not-applicable — nothing renders user input"; and on the duplicate issue #106: "I deleted issue #106 as duplicate. No need to do anything. Work #105." — https://github.com/AlastairZeved/Earp-Street-Park/issues/105

**The record.** The `_headers` file ships at the repository root (Netlify reads it from the `deploy` branch per B10) with the ruled policy, verbatim from the ruling:

```
default-src 'none'; img-src data:; style-src 'unsafe-inline'; form-action https://formspree.io; frame-ancestors 'none'; base-uri 'none'
```

plus `Referrer-Policy: strict-origin-when-cross-origin` — the exact value B1's standing caution names as the strictest setting that is safe for Formspree. `style-src 'unsafe-inline'` is unavoidable while the design system lives in one inline `<style>`; `img-src data:` covers the inlined photo prints and favicon. B1's "no security headers" acceptance is superseded **for headers only** — its other three accepted findings (no branch lock, the deleted dev script, unsigned authorship) stand untouched, as does the Referrer-Policy landmine. The issue's remaining items are ruled out by the owner: the page ships zero `<script>` tags (the "prefer external .js" ask is already the page's steady state, and repo law bans JavaScript regardless), and the page renders no user-supplied content — the form POSTs straight to Formspree, which renders submissions in its own dashboard.

### B17. The plan sheet moves into the middle pane, beside the lot photo at equal size; the form prints below both; the right pane keeps only the Come Say Hi flier, and the empty space left behind is not filled (issue #109, the owner's ruling of record; supersedes B15's right-pane pin of the plan sheet and retires the #76/#92/#102 flier-headroom clamp)

**Source:** issue #109 (owner, ruling of record), transcribed verbatim: "The middle pane is too large for just one image stacked on top of one form.

Move the \"What We'd Like to Do\" component to the middle pane, on the right side of the image and at the same height and width so they're equally sized (scaled where the image scales, maintaining the vertical scroll bar in the \"WHAT WE'D LIKE TO DO\" component).

Once complete, the middle pane should read:

\"IMAGE\" | \"WHAT WE'D LIKE TO DO\"
       CONTACT FORM


Once complete, the right pane should only contain the \"COME SAY HI!\" component. Do not move it, do not resize it, do not fill in the empty space left behind." — https://github.com/AlastairZeved/Earp-Street-Park/issues/109

**The record.** Shipped as PR pending owner review. The middle pane splits
into two equal halves: the lot window takes `left: 22% / width: 27.5%` and
`.note--plan` moves to `left: 50.5% / width: 27.5%` — equal widths, 1% of
fence air between them, both at `height: calc(96% - var(--stories-block))`
so they scale together as the window scales; the plan sheet's own
`#panel-plan` vertical scrollbar stands (`overflow-y: auto` unchanged), and
the sheet species is untouched (same `.note` paper, tape, shadow, +0.5°
tilt). The stories sheet (`left: 22% / width: 56%`, bottom 2%) prints below
both, untouched. `.head-lines` (Come Say Hi!) is unmoved (`right: 1.2%,
bottom: 2%, width: 20.5%`) and is now the right pane's only resident; the
empty space above it is left as the ruling directs. With the plan sheet out
of the right pane, the flier-headroom clamp
(`clamp(194px, 488px - 19.2vw, 342px)`, #76/#92/#102) is retired — nothing
shares the flier's column anymore. B15's plan-sheet pin (`left: 78.3% /
width: 20.5%`) is superseded for the plan sheet only; B15's side panes and
the centered 56% middle column stand. `docs/UIUX.md` §5/§5.1 and
`docs/PRD.md` §3/§4 are amended by this ruling in the same PR; no token or
hex changes, so `test/tokens.js` needs no assertion rewrite.

**Correction addendum (chat, 2026-10-15):** The record says "Shipped as PR pending owner review" without a number. Merged via PR #117.

**Measured outcome.** Desktop viewports sampled with the shipped pins:
`#panel-plan`'s scroll region stays live in the narrower column — scrollHeight
2728px against a 300px client at 761vw, 1024/330 at 1247vw, 784/278 at
1440vw — and the plan sheet clears the stories sheet below it at every
sampled width (6.5px at 761vw, 0.5px at 1247vw, both bounding-box readings
of the tilted sheets; the tape-printing-over convention holds). The lot
print inside the narrower window pane takes the pane's width cap and centers
vertically (the §4.2 mechanic, unchanged); the phone grid is untouched.

**Source addendum:** https://github.com/AlastairZeved/Earp-Street-Park/issues/109

### B18. The middle pane stacks instead: the lot photo takes the top of the pane at full width, and What We'd Like To Do and Give Me A Shout! share the row beneath it — plan on the left, stories on the right (the owner's chat amendment to issue #109, 2026-10-06; supersedes B17's photo-beside-plan render and retires `--stories-block`)

**Source:** the owner's amendment to issue #109, stated in chat with the
site's agent, 2026-10-06, transcribed verbatim: "Actually, we're going to
make a different layout swap as an amendment to the issue now that I've seen
the middle pane visually with three components in it. The image will stay at
the top of the stack, but underneath it will be both \"WHAT WE'D LIKE TO
DO\" AND \"GIVE ME A SHOUT!\" side by side. \"WHAT WE'D LIKE TO DO\" section
belongs on the left and \"GIVE ME A SHOUT!\" belongs on the right. Does that
make sense?" The agent confirmed and read the ruling back (photo on top at
the pane's full 56% width; plan left / stories right beneath it; the right
pane still only the Come Say Hi! flier, empty space standing) before
implementing; the owner's review of this PR is the confirmation of record.
The amendment is of record on issue #109, the issue it amends —
https://github.com/AlastairZeved/Earp-Street-Park/issues/109

**The record.** Same PR as B17. The middle pane is a stack: `.window`
returns to the pane's full `width: 56%` and takes `height: calc(96% -
var(--stories-row))`; a `.middle-row` wrapper (absolute, `left: 22% / bottom:
2% / width: 56%`) holds the two sheets as equal halves — `.note--plan`
(`left` half, absolute, `top: 0 / bottom: 0`, width 49.5%) and
`.note--stories` (in flow, the row's height-setter per #56, `margin-left:
50.5% / width: 49.5%`). 1% fence air sits between the halves. The plan
sheet's `#panel-plan` scrollbar stands. `--stories-row: clamp(308px, 524px -
19.8vw, 373px)` replaces `--stories-block` (19.25rem): the half-width form
re-wraps taller in the narrow column — measured 372.6px at 761vw (the
Name/Email labels re-wrap), 348.7 at 800, 324.8 at 900, 325 at 1000, 303.5
at 1100, then flat 306–307px above 1100; the clamp clears the measurement at
every sampled width (bounds agent-derived, not an owner ruling; measured
air runs 0.9px at 761vw and 1.8px at 1000vw, widening to 17–22px across the
800–1100vw band where the linear preferred term over-predicts the non-linear
re-wrap — the tape prints over fence there, not over the photo). On phone
the wrapper dissolves (`display: contents`) and the sheets return to their
grid areas, their phone values re-pinned at `.field`-prefixed specificity so
the desktop row rules cannot out-rank them. B17's equal-size law carries over unchanged —
it now binds the plan and stories halves rather than the photo and the plan
sheet. `docs/UIUX.md` §5/§5.1 and `docs/PRD.md` §3/§4 are amended in the
same PR.

### B19. The hero paragraph loses its final parenthetical; the preceding sentence ends with the period (issue #108, owner ruling; amends B11's transcribed copy)

**Source:** issue #108 (owner ruling), transcribed verbatim: "Remove just this text line: (we're still itching to learn the history of those cement planters!)

Make sure the previous line still ends with the period." — https://github.com/AlastairZeved/Earp-Street-Park/issues/108

**The record.** The hero paragraph's closing sentence now reads "...drop us a message with the form on this page." — the parenthetical "(we're still itching to learn the history of those cement planters!)" is deleted and the sentence carries the period. Everything else in the paragraph stands exactly as transcribed in B11 (with B11's chat amendment, "this old park"). `docs/UIUX.md` needs no edit; `docs/PRD.md` §3 quotes no hero copy.

**Source addendum:** https://github.com/AlastairZeved/Earp-Street-Park/issues/108

### B20. The form sheet's title reads "GIVE US A SHOUT!", not "GIVE ME A SHOUT!" (issue #111, owner ruling)

**Source:** issue #111 (owner ruling), transcribed verbatim: "The section "GIVE ME A SHOUT!" needs an edit to: "GIVE US A SHOUT!"" — https://github.com/AlastairZeved/Earp-Street-Park/issues/111

**The record.** The stories sheet's `.note-title` markup becomes "Give us a shout!" — the CSS uppercase render produces "GIVE US A SHOUT!". `docs/PRD.md` §3 item 6 is amended in the same PR.

**Correction addendum (chat, 2026-10-15):** PRD §3 has no numbered items; the stories sheet is PRD §4 item 7, not §3 item 6.

### B21. The standalone "Lots of weeding!" line is removed from the What We've Done sheet (issue #112, owner ruling)

**Source:** issue #112 (owner ruling), transcribed verbatim: "Remove this entire line from the "WHAT WE'VE DONE" section:

"Lots of weeding! I didn’t realize how quickly it can get overgrown across the fencing and in the planters."" — https://github.com/AlastairZeved/Earp-Street-Park/issues/112

**The record.** The `.note-face` line directly under the sheet's title is deleted. The identical sentence opening the 9/2/2026 entry — a different, dated line that continues into tree-planting copy — stays, per the owner's confirmed scope (standalone line only; entry untouched).

**Source addendum:** https://github.com/AlastairZeved/Earp-Street-Park/issues/112

### B22. The plan sheet is replaced with a five-item bullet list — bullet style instead of checkbox style, the owner's new copy verbatim (issue #113, owner ruling; supersedes B7's "checkbox list alone" render)

**Source:** issue #113 (owner ruling), transcribed verbatim: "The "WHAT WE'D LIKE TO DO" section needs several copy edits. Right now it reads: " A fence along the street edge Finding some sort of fencing we can rig onto the metal fence posts. I’m thinking wood pallets could do the job nicely (and free!)
A “No Dumping” sign Our block captain can request one for free, but if we don’t have a captain then I’ll keep an eye on Facebook marketplace for one.
Fresh slats on the picnic table and benches We need some new wood for the benches and picnic table. They’re easy to replace and the current wood is too damaged to repair easily. Then we can paint them and get them looking nice! That’s 18 pieces of 2”x6” pressure treated lumber I’m looking for.
Trees in the existing planters Until I can get the Redevelopment Authority’s “permission” to do work restoring this lot as a park, we can’t request a tree from PHS. I’m working on getting “permission”, but until then if anyone knows of some free Fig trees or shade trees, let me know! " We are replacing this with a bullet point style instead of checkbox style and updating the copy to read: "- Put up a fence but not a tall fence, maybe hip height wood fence to help stop the dumping there
- Put up a "No Dumping" sign (our Block Captain can request a free one)
- Replace the wood slats for the picnic table and two benches, then paint/seal the wood so they last
- Plant some container trees in the planters. Something that can provide some shade in the summer, but not large trees that can't fit in a planter
- Repair the cracked pavement across the lot (working on getting some grant money to pay for it)"" — https://github.com/AlastairZeved/Earp-Street-Park/issues/113

**The record.** The `.punch` list prints the five lines above, verbatim, with no title spans, no generated colon, and no `STUB:nextup-*` fill points (the ruling replaces the section's copy entirely, so the fill points go with the copy they were waiting to fill). The checkbox squares (`.punch li::before`, 1.05rem bordered box) are retired and the list joins the site's existing disc-bullet species (`.need .materials`: `list-style: disc`, 1.1rem indent) per the owner's confirmed choice — no invented marker. B7's record stands as history ("only the checkbox style list should be remaining"); B22 supersedes its rendered form: the sheet is the list alone, now in bullet style. The dark-mode checkbox-fill rule is amended to cover form inputs only. `docs/UIUX.md` §2.3/§3 and `docs/PRD.md` §3 are amended in the same PR.

**Correction addendum (chat, 2026-10-15):** The plan list lives in PRD §4 item 5, not §3.

### B23. A new flier, "WHAT WE NEED", joins the right pane above the Come Say Hi! flier — a checkbox list; the checkbox squares return for this flier's list only; the third item's parenthesis closes (issue #110, the owner's ruling of record, with three in-chat rulings; amends B17's "right pane keeps only the Come Say Hi flier" render)

**Source:** issue #110 (owner, ruling of record), transcribed verbatim: "Need a new flier component added to the right-most pane, above the section "COME SAY HI!".

This component is titled:
"WHAT WE NEED"

The body should be a checkbox style list that reads:
"- 18 pressure-treated slats, 2x6 10' long
- Paint
- A "No Dumping" sign (our Block Captain can request it"
- Hip height fencing (maybe wood pallets would work?)
- Container trees (trees that don't have sprawling roots)"


The flier should be styled like all of the other flier components, no new styles, fonts, colors, or components are to be introduced.

Once complete, the right pane should read:

WHAT WE NEED
COME SAY HI!


Both components stacked on top of each other, with the top of "WHAT WE NEED" section aligned with the top of the other two panes, below the header. No scrollbar should be needed." — https://github.com/AlastairZeved/Earp-Street-Park/issues/110

And the owner's three rulings in chat with the site's agent, 2026-10-06, on the questions the issue's text left open, transcribed verbatim: on the third list item, whose parenthesis the issue body leaves unclosed — "Close the paren: (our Block Captain can request it)"; on the list style, against B22's site-wide retirement of the checkbox squares — "Reinstate the retired checkbox squares for this flier's list only"; and on the list's text size, in answer to the measured conflict that at body 16px the two right-pane fliers overlap by 297px at the 761vw desktop floor while at the flier species' own `.smallprint` face size the pair clears at every sampled width — "List at .smallprint 0.78rem — the flier species' own body size; fits at every desktop width". The owner's review of this PR is the confirmation of record (the B18 pattern).

**The record.** The new flier joins the Come Say Hi flier's own species
(`.head-lines`): paper surface, note shadow, −0.5° tilt, the two tape strips,
the `.say-hi.flier` title treatment (#76: "there was no reason it should have
been different") — no new styles, fonts, colors, or components. Its only new
values are its pin's top and bottom: `top: 2%` / `bottom: auto` — the right
edge (`right: 1.2%`) and the 20.5% column are the base `.head-lines` values,
inherited — the same
top line as `.note--week` and `.window`, below the header, exactly as the
ruling directs. The Come Say Hi flier keeps its `bottom: 2%` pin untouched
(B5: "leave exactly where they are"); the two fliers stack in the pane, and
the fence air between them is whatever the content leaves. The list prints
the retired checkbox species verbatim — the pre-#113 `.punch` squares
(2.1rem indent, 1.05rem square, 2px `--ink` border, `#fffdf6` fill), with
their dark-mode dusk fill (`#2b2720`) restored alongside the form inputs'
§2.3 remap — for this flier's list only; the plan sheet stays the B22
disc-bullet list, and the list items carry plain weight per the B9/B12 body
rule. The list's face prints at the `.smallprint` size (§3.3 — the flier
species' own body size, the size Come Say Hi's face prints), per the owner's
in-chat size ruling above. The list is not a scroll region ("No scrollbar
should be needed") — it
prints in full like every other flier's face. On phone the flier takes its
own row at the top of the flier run, above the Come Say Hi flier (the #46
top-of-flow pin is not moved — the needs flier stacks above it, the desktop
reading order), re-pinned at `.field` specificity so the desktop top pin
cannot leak (the B18 pattern). No token or hex change: `#fffdf6` and
`#2b2720` are already shipped and documented (UIUX §2.3). `docs/UIUX.md`
§2.3/§3/§4.3/§5 and `docs/PRD.md` §3/§4 are amended in the same PR.

**Correction addendum (chat, 2026-10-15):** The record quotes B5 as saying "leave exactly where they are". That phrase is not in B5's Source line. The owner cannot confirm its origin; it may come from issue #70's body.

**Measured outcome.** Agent-derived measurements at 956px viewport height
(the issue family's reference height): the needs flier's top line matches
`.note--week`'s bounding-box top to 0.1px at 761/1000/1247/1440vw, and the
air between the two fliers' bounding boxes runs +3.1px at 761vw, +39px at
800vw, +110px at 900vw, +164px at 1000vw, +247px at 1247vw, +285px at 1440vw
— the same clearance standard B17 accepted (0.5px). The minimum (+3.1px at
the 761px floor) is less than one line of the `.smallprint` face, and the fit
is height-dependent: at desktop windows shorter than ~950px the two fliers
overlap with no scroll fallback (the list is not a scroll region, per the
ruling). The numbers are recorded here so a future copy edit or a shorter
fit envelope can be ruled on with the render measured, not eyeballed. Come
Say Hi's own bounding box is unchanged by this ruling (bottom 2% pin,
field-relative, verified at every sampled width).

**Source addendum:** https://github.com/AlastairZeved/Earp-Street-Park/issues/110; chat, 2026-10-06

### B24. The body font stack leads with Fira Sans — every sans element on the page renders in Fira Sans, not just the body paragraphs; the Bold-only Roboto install that made all 400 text render bold is routed around (issue #114, owner ruling in chat with the site's agent, 2026-10-06)

**Source:** the owner's ruling in chat with the site's agent, 2026-10-06,
transcribed verbatim: "Use Fira Sans and update the font so it's consistent
throughout the page, not just the body texts." — https://github.com/AlastairZeved/Earp-Street-Park/issues/114

**The record.** `--font-body` becomes `"Fira Sans", -apple-system, "Segoe UI",
Roboto, "Helvetica Neue", Arial, sans-serif` — Fira Sans leads, the previous
system fallbacks stand behind it. Measured root cause of #114: the shipped
weight map already put every body element at 400 (B9/B12 verified live), but
on the owner's machine the stack's first present family, Roboto, existed as a
single Bold face (`~/.local/share/fonts/Roboto-Bold.ttf`, no Regular), so the
browser drew weight 400 with the Bold face — every sans element on the page
rendered bold while the monospace dates (a separate stack, landing on a
regular face) printed thin beside them. The agent rendered the same paragraph
at 400 and 700 and measured them pixel-identical (median stroke 5.0px, ink
fraction 0.167 at 2x, platform font reported as Roboto for both) before
presenting the conflict; the owner's screenshot letterforms match Roboto Bold.
"Consistent throughout the page" is read as every element that uses the body
stack — entries, lists, the hero, form labels, the button — one family. The
serif species (`.note-title`, `h1`, Georgia stack) and the mono species
(`.entry-date`, `--font-stub`) are separate pinned stacks and are unchanged.
Fira Sans carries Regular and Bold on the owner's machine, so the Send
button's 700 keeps a true bold. `docs/UIUX.md` §3.1 is amended in the same
PR; no token or hex changes, so `test/tokens.js` needs no assertion rewrite.

### B25. The fliers swap places — WHAT WE NEED takes the middle pane's lower right (the stories slot), and GIVE US A SHOUT! joins the right pane BELOW the Come Say Hi! flier (issue #122, owner instruction; supersedes B23's right-pane arrangement and B18's stories-right render)

**Source:** issue #122 (owner), transcribed verbatim: "Swap the placement of
the flier "GIVE US A SHOUT!" with the flier "WHAT WE NEED" so that "WHAT WE
NEED" is in the middle pane, lower right, and the "GIVE US A SHOUT!" flier is
in the right pane - but put the "GIVE US A SHOUT!" flier BELOW the "COME SAY
HI!" flier instead of above it." —
https://github.com/AlastairZeved/Earp-Street-Park/issues/122

**The record.** Opened as PR pending owner review. WHAT WE NEED keeps the
`.head-lines` flier species wholesale (B23: no new styles, fonts, colors, or
components) and takes the stories sheet's old slot: the right half of
`.middle-row` (`margin-left: 50.5%; width: 49.5%`), in flow, and the row's
height-setter — the stories sheet's old #56 job; the plan sheet stretches to
meet it as before. GIVE US A SHOUT! keeps its own `.note` paper-sheet species
untouched (−0.3° tilt, full-length form, #56: never a scroll region) and joins
the fliers' 20.5% column: `right: 1.2%; bottom: 2%`, the pin WHAT WE NEED held
under B23. The Come Say Hi! flier takes the top pin (`top: 2%`) — B23's "keeps
its `bottom: 2%` pin untouched" is superseded by this ruling; the two
right-pane sheets stack Come Say Hi! above GIVE US A SHOUT!, exactly as the
ruling directs. `--stories-row` is re-derived for the new height-setter (the
needs flier's natural re-wrap: 359.6px at 761vw, ~304 at 850–950, a flat
~288–291 band to 1350, ~235 at 1400 and above): `clamp(240px, 462px - 12vw,
365px)`, measured air positive at every sampled width (6.3px at 761vw,
10.7px at 1350, 6.2px at 1920) — the calc token is agent-derived, not an
owner ruling. The phone render keeps its structure (grid-areas unchanged; the
phone flier run still reads WHAT WE NEED above Come Say Hi!, the sheets keep
their phone rows), and the base phone `.head-lines` rule re-pins
`top`/`right` to auto — the desktop 2%-pin family had begun leaking onto the
phone fliers when B25 moved Come Say Hi! to the top pin; the run now prints
at its true flow position (measured ~3px lower than the shipped render, the
old bottom-pin leak removed). Measured fit envelope, recorded so the owner
can rule with the render measured (the B13/B23 pattern): the right pane's
two sheets fit down
to ~723px of viewport height at 1247vw (air 8.5px) and 720px at 1280vw
(5.6px); below that the GIVE US A SHOUT! sheet rides over the Come Say Hi!
flier with no scroll fallback (176px of overlap at 761×720, where Come Say
Hi!'s face re-wraps to 299px) — the list and the form are both non-scroll
regions by ruling, so no fix exists inside the current law.
`docs/UIUX.md` §4.3/§5 and `docs/PRD.md` §3/§4 are amended in the same PR; no
hex or token changes, so `test/tokens.js` needs no assertion rewrite.

**Correction addendum (chat, 2026-10-15):** The record says "Opened as PR pending owner review" without a number. Merged via PR #123.

### B26. Montserrat Alternates everywhere — the entire page renders in the handrolled self-hosted Montserrat Alternates; the serif and mono species' families are replaced with it; no other font is used anywhere; the bold roles keep literal 700 via a handrolled 700 face (issue #124, owner ruling; supersedes B24's Fira Sans stack and amends UIUX §3.1's "no font files" rule)

**Source:** issue #124 (owner, ruling of record), transcribed verbatim: "The
font used throughout the entire website needs to be Montserrat Alternative.
It is currently already being used in the repo AlastairZeved/TheBoards where
it was handrolled. Handroll it for this repo as well - do not use an API call
or introduce dependencies; add the font file(s) here in-repo and then ensure
it's being used throughout the entire page. no other font should be used
anywhere." — https://github.com/AlastairZeved/Earp-Street-Park/issues/124

**The record.** The owner's reference implementation is TheBoards' handroll:
Latin-subset woff2 committed in `fonts/`, self-hosted `@font-face`, no CDN,
no API call at runtime, no dependency (TheBoards styles.css §13.1, B50 there).
The 400 face is byte-identical to TheBoards'
`fonts/MontserratAlternates-400.woff2` (same md5) — the same handroll source;
the 700 face is handrolled by the same pipeline because ESP's weight map
(B9/B12) pins its bold roles at literal 700 (the Send button, the computed
h2 default behind `.note-title`/`.say-hi.flier`) and TheBoards ships only
400/600/800. Two faces ship: 400 and 700 — the weights the weight map uses;
no unused face files are added. `font-display: swap` is transcribed from the
TheBoards handroll the owner named. All three family tokens lead with
`"Montserrat Alternates"` — `--font-body`, `--font-display` (the serif
species' Georgia stack is replaced; sizes, uppercase, letter-spacing, the 2px
ink underline are unchanged), and `--font-stub` (`.entry-date` keeps weight
400 per B12, `--rust` and letter-spacing 0.04em unchanged). B24's Fira Sans
B24's Fira Sans stack is superseded. `docs/UIUX.md` §3 is amended in the same PR.

**Correction addendum (chat, 2026-10-15):** The record cites `(TheBoards styles.css §13.1, B50 there)`. B50 is a ruling in TheBoards repo's own ledger, not this one. A bare `B<n>` always means this file's ruling. Reworded to `TheBoards' B50` so the citation is unambiguous.

### B27. The CSP gains `font-src 'self'` — the B26 handrolled woff2 faces load wherever `_headers` ships; without the directive `default-src 'none'` refuses them and production silently renders system fallbacks (issue #128, owner ruling; amends B16's pinned policy)

**Source:** issue #128 (owner, ruling of record), transcribed verbatim: "Measured
fix: append `font-src 'self';` to the CSP in `_headers`." — the owner's session
chat confirms the delivery as one PR: "Yes — transcribe the ruling, append it to
DECISIONS.md, edit _headers, all in one PR" and keeps the scope to "only the CSP
directive and the DECISIONS.md record amendment" — https://github.com/AlastairZeved/Earp-Street-Park/issues/128

**The record.** B16's policy was pinned verbatim without `font-src`, so under
`default-src 'none'` the two self-hosted `fonts/` woff2 files from B26 are
refused wherever the header ships (Netlify reads `_headers` from `deploy` per
B10) — production rendered system fallbacks while every local test and render
passed. The policy becomes `default-src 'none'; img-src data:; font-src 'self';
style-src 'unsafe-inline'; form-action https://formspree.io; frame-ancestors
'none'; base-uri 'none'`. B16's other directives are unchanged — in particular
the Referrer-Policy landmine (B1) is untouched. No hex, token, or UIUX value
changes, so `test/tokens.js` needs no assertion rewrite.

### B28. The `_headers` policy gains `Strict-Transport-Security: max-age=31536000; includeSubDomains` and `X-Content-Type-Options: nosniff` — the hardened static-site pair; both are belt-and-suspenders under `default-src 'none'` (issue #118, owner ruling in chat with the site's agent, 2026-10-07; amends B16's pinned policy)

**Source:** issue #118 (owner, ruling of record), transcribed from the owner's
session chat 2026-10-07 in answer to the measured conflicts presented there:
on which additions to rule in, the owner chose "Both — HSTS +
X-Content-Type-Options"; on the HSTS value, the owner chose
"max-age=31536000; includeSubDomains" (the issue's proposal, no `preload`).

- https://github.com/AlastairZeved/Earp-Street-Park/issues/118

**The record.** B16's policy ships two new lines in `_headers`: the HSTS line
rules in the issue's exact value `Strict-Transport-Security:
max-age=31536000; includeSubDomains` — HTTPS forced for every future visit
after the first, so a downgrade/sslstrip attempt against a return visitor
fails — and `X-Content-Type-Options: nosniff` stops the browser MIME-sniffing
a response into something executable the CSP did not allow. Neither closes a
live hole under `default-src 'none'`; the owner ruled them in as the standard
hardened pair a static site carries. B16's other directives are unchanged — in
particular the Referrer-Policy landmine (B1) is untouched. No hex, token, or
UIUX value changes, so `test/tokens.js` needs no assertion rewrite.

**Source addendum:** https://github.com/AlastairZeved/Earp-Street-Park/issues/118; chat, 2026-10-07

### B29. The Park Party Palooza flier board joins the right pane — the owner's attached mockup transcribed wholesale above the Come Say Hi! flier, which moves down to just above GIVE US A SHOUT!; the board reaches up into the header pane, overlapping the header divider bar, and scale-to-fits the space (issue #132, the owner's ruling of record, with in-chat rulings; amends B25's right-pane render)

**Source:** issue #132 (owner, ruling of record), transcribed verbatim:
"Move the flier for \"Come Say Hi!\" down so it sits just above \"Give us a
shout\" without overlapping.

In the empty space created, add the attached flier. The flier should fit from
the header pane, overlap the header divider bar, and stop just above the \"Come
Say Hi!\" flier without overlapping it (Once the \"Come Say Hi!\" flier is
moved down to above the other flier). Scale it to fit. It should not overlap
any of the title text or paragraph, and it should not overlap the image." —
https://github.com/AlastairZeved/Earp-Street-Park/issues/132

And the owner's rulings in chat with the site's agent, 2026-10-07/08,
transcribed verbatim: on scope — "The whole mockup set (all ten fliers +
decorations)" and, asked to confirm an emoji exclusion, "No — include the emoji
decorations after all"; on the measured conflict that the mockup's display
face is a Georgia serif against B26's "no other font is used anywhere" —
"Render the new flier in Montserrat Alternates per B26"; on the withdrawn
first attempt (PR #133, closed unmerged with the owner's comment "the wrong
file was attached and used. needs to be cancelled and started over") — "Start
over entirely — ignore the closed PR's diff, re-derive from the new file";
confirming the attachment — "It is the right file … party-for-the-park-flier-
website.html is the attached file to the issue" and "Those rulings still
stand; apply them to the correct file"; and correcting the first attempt's
placement reading — "that other branch also got wrong that the flier is
allowed in the header pane, overlapping the header bar and filled to fit."

**The record.** The right pane is one flex column, `.party-pane` — pinned
`right: 1.2%; width: 20.5%; top: calc(-0.4rem - 3px); bottom: 2%` (the top
derivation, agent-derived and commented: the header is `.field`'s previous
flex sibling behind the 0.4rem board gap and the rule is its 3px double
border, so the pane's top edge lands exactly on `.head-rule`'s top line —
the board overlaps the divider bar) — holding, bottom-up in flow: the
Palooza board, Come Say Hi!, and GIVE US A SHOUT!, separated by the family
gap (`--space-3`). The board transcribes the owner's attached mockup
wholesale inside an 850×876 `.stage`: the title flier (the pumpkins JPEG
data URI verbatim, the rust "Palooza" span, the where/when lines, the italic
rain-date fine print, the .fall-art cut-paper shapes), the story flier,
Baked Goods, Bobbing for Apples, Hot Chocolate, Good Tunes, Mulch the
Planters, Candy, and the fifteen emoji decorations — every px position,
padding, font-size, and rotation the attachment unmodified. Its fonts
resolve through the site's tokens (B26: the mockup's Georgia/system stacks
never ship); its paper, tape, and shadow values are the site's species
values. The stage scales to fit the space by one transform factor,
`scale(min(tan(atan2(100cqw, 850px)), tan(atan2(100cqh, 876px))))` via
container-query units, origin `50% 100%` — it grows upward off the Come Say
Hi! flier, and being height-limited at the sampled viewports its top edge
meets the pane top (the rule); `overflow: clip` replicates the mockup's own
crop (its bottom emoji row sits past y=876 and was never visible in the
attachment). The stage's own fence background (`--fence` + `--fence-tile`)
is NOT shipped — the site's fence is already behind the pane and a second
texture inside the pane would be an invented one (the B5 species rule); the
stage is transparent over it. B25's `top: 2%`/`bottom: 2%` pins for the pane's
two sheets move onto `.party-pane` (`top` retired — the pane's top is the
rule now); both sheets come into flow. On phone (≤760px) the pane dissolves
to `display: contents` and the board joins the flier run's top as its own
grid row (area `party`), printing at the stage's own 850/876 aspect ratio.
`docs/UIUX.md` §4.3/§5/§5.1/§5.3 are amended in the same PR; no token or hex
changes, so `test/tokens.js` needs no assertion rewrite.

**Measured outcome** (agent-derived, headless Chromium bounding boxes; the
numbers recorded so a future ruling measures against the render, not prose.
Re-measured on this branch after the review fixes — the review's code-quality
pass measured this record's first numbers and they did not reproduce: at
761×800 the stage rendered 0.0px tall and the true fit envelope was ~930–940px,
not the recorded ≈910px; the numbers below replace them and are the ones the
render actually gives): the stage's top edge equals `.head-rule`'s top wherever
the stage renders at all (176.3 == 176.3 at 1000×956, 176.9 == 176.9 at
1440×1000); the board's box and Come Say Hi!'s box are separated by a
structural margin, not by luck of the attachment's composition — the pane gives
Come Say Hi! the family `--space-3` gap above it too, measured 18.3–19.2px of
air at every sampled viewport; Come Say Hi! clears GIVE US A SHOUT! by 17–19px
at every sampled viewport (761×800, 900×1100, 1000×956, 1280×900, 1440×1000,
1920×1200); the lot photo's right edge clears the pane's left at every sampled
viewport (61.0px at 761×800, 13.9 at 1000×956, 24.9 at 1440×1000, 13.7 at
900×1100); desktop scroll stays zero at all six (measured
`scrollHeight == innerHeight`). Fit envelope: below ≈930px of viewport height
at 761vw the pane's three items over-subscribe the space and the stage's
transform factor bottoms at zero — the Palooza board renders as nothing at all
(0.0px of stage height measured at 761×700, 761×800, 761×900, 761×920 and
761×925; first sliver, 0.1px, at 761×930; 4.9px at 935; 19.2px at 950). This
is the B25 recorded below-envelope band, and the record must say its mechanism
of failure CHANGED: B25's failure was overlapping sheets; this render's
failure is a vanished board plus the stories sheet running past the viewport —
at 761×800 the stories sheet's box bottom is 901.0px against the 800px
viewport (the Send button's bottom at 855.7px), so GIVE US A SHOUT!'s message
field and Send are cut off and the root `overflow: hidden` (#56: never a
scroll region) gives them no scroll. The owner's ruling fits the run to the
space ("Scale it to fit"); the band below ≈930px at 761vw is where that fit
has no home. The attachment is the owner's composition and is not re-laid-out
at any width.

**Superseding note** (the owner's ruling of record, 2026-10-08, issue #135;
supersedes the paragraph above recording the stage's fence background as NOT
shipped — the removal of the stage's background in PR #134 was an agent
adaptation, not an owner ruling; appended, never edited away).

**Source:** issue #135 (owner, ruling of record), transcribed verbatim: "PR
#134 (issue #132) ships the Park Party Palooza board without its own
background: the attached mockup's fence background (`--fence` + the
`--fence-tile` data URI) was stripped and the stage left transparent so the
site's own fence shows through. That reading treats the board as merged into
the page. It isn't.

The board is a **self-contained component of its own** — the whole
composition (background included) is placed on top of the page, the way the
mockup itself renders. Its overlap with the page — the header pane and the
header divider bar per B29 — is the component overlapping, not the component
dissolving into the site's background." —
https://github.com/AlastairZeved/Earp-Street-Park/issues/135

**The record.** The stage ships the mockup's own fence background, verbatim
from the attachment: the `--fence` ground color and the `--fence-tile` WebP
data URI inside the 850×876 stage, exactly as the attachment renders it. The
mockup's `.stage` rule is transcribed — `background-color: var(--fence);
background-image: var(--fence-tile); background-repeat: repeat;` — and its
values are byte-identical to the site's own `--fence`/`--fence-tile` tokens,
so they resolve through the tokens; no new hex or data URI ships.
`docs/UIUX.md` §4.3 is amended in the same PR; no other token or hex changes,
so `test/tokens.js` needs no assertion rewrite.

**Source addendum:** https://github.com/AlastairZeved/Earp-Street-Park/issues/132; https://github.com/AlastairZeved/Earp-Street-Park/issues/135; chat, 2026-10-07; chat, 2026-10-08

### B30. The Palooza board's fit region is the right flier column itself, from the very top of the page down to just above the Come Say Hi! flier — the board scale-to-fits that region, centered horizontally in the column, never wider than the column, never clipped, never overlapping the photo or the header text (issue #138, the owner's ruling of record with in-chat rulings and an annotated screenshot; amends B29's pane-top anchoring)

**Source:** issue #138 (owner, ruling of record), transcribed verbatim:
"Third request: the flier for the Park Party Palooza should scale to fit to
the top of the page. Not the top of the body section underneath the header.
Not the tiny scaled version it is in the below screenshot.

Scale the Park Party Palooza Party's size UP to fit from THE TOP OF THE
WEBSITE PAGE, ON TOP OF THE HEADER PANE, AND BELOW THE HEADER PANE INTO THE
DEAD SPACE ABOVE "COME SAY HI!" FLIER." —
https://github.com/AlastairZeved/Earp-Street-Park/issues/138

And the owner's rulings in chat with the site's agent, 2026-10-08,
transcribed verbatim (expletives redacted at the owner's standing
direction): on scale and fit — "No overlap, no clipping. There is more than
enough room here. If it's too large, reduce the size vertically and SCALE IT
TO FIT AS INSTRUCTED"; on centering — "CENTER IT."; on the phone run — "Yes
— phone keeps the natural-aspect row, top of the flier run"; on placement —
"the flier should be centered in the top right corner, lying both above and
below the header's divider line, centered to that space. It can grow both
vertically and horizontally BECAUSE PER MY SCREENSHOT WHICH IS THE CORRECT
WEBSITE ([expletive removed]) IT IS NOT CURRENTLY SCALING TO FIT ALL
VIEWPORTS AND IT IS NOT PROPERLY SIZED AND IT IS NOT PROPERLY PLACED TO
WHERE IT SITS BOTH ABOVE AND BELOW THE HEADER'S DIVIDER LINE."; on width —
"HOW IS IT REACHING THE PHOTO? IT SHOULDN'T EVEN BE GROWING WIDER THAN THE
"COME SAY HI!" FLIER! IT SHOULD BE CENTERED HORIZONTALLY TO THAT WHOLE PANE.
WHAT IN THE WORLD IS GOING ON? THIS IS BASIC INSTRUCTION"; on the header
text block — "The text in the header should be scaling to fit within its
block. Its block stops at the border of the rightmost pane. What is so
complicating about this? attached is yet another screenshot with markup.
This time the markup shows the layout of page and how the each pane is
configured and mapped. And according to this, you shouldn't have a single
issue that you're coming at me with."; and ruling the
region by an annotated screenshot — "a picture with markup showing the exact
placement this [expletive removed] flier needs to be centered within" — the
annotation drawing the region as the Come Say Hi column's own width, from
the top of the page down to the top of the Come Say Hi! panel, the flier
centered within it; and the pane map — a second annotated screenshot whose
red outlines bound each pane (header text block, left column, middle photo
pane, the two bottom-middle panes) and draw one full-height vertical line
as both the header text block's right boundary and the flier column's left
edge — the header text abuts the column flush.

**The record.** The fit region is the right flier column — the Come Say Hi
column's own width — from the very top of the page (y=0) down to just above
the Come Say Hi! flier. The board scale-to-fits that region by the B29
`min(width-fit, height-fit)` transform factor, unchanged: it grows as large
as the region allows, never wider than the column, never clipped, never
overlapping the lot photo or the header text; horizontally centered in the
column (the stage's existing `left: 50%` center line); anchored to the TOP
of the page (the owner's in-chat ruling: "the park party flier should
anchor to the top of the page; leave come say hi and give us a shout fliers
alone") — the `.stage` moves from B29's bottom-center origin to top-center
(`top: 0; transform-origin: 50% 0`): the scaled board hangs from the page
top and grows downward into the space above Come Say Hi!, stopping above it
without overlapping (the `--space-3` flow gap), and the two sheets below
are untouched — their sizes are the sheets' own content re-wrap, measured
byte-identical to B29's render at every sampled viewport. The header text
block gains its ruled boundary: `.board-head h1` and `.hero-line` take
`margin-right: 21.7%` (the flier column's 1.2% + 20.5%, B25) so the header
text wraps within the field's left 78.3% and can never run under the board
— before the boundary the board's opaque fence background covered
197×98px of the hero paragraph at 1000×956, 150×98px at 761×960 and 21px of
its line tails at 1200×800; after it, the paragraph's glyphs clear the
column's left edge at every sampled viewport (1200×800 by 1px, 1000×956 by
2.7px, 761×960 by 1.3px; at 1440vw and wider the text already wrapped left
of the column). The `.head-rule` is not touched — it stays the page-wide
divider the board straddles.
Mechanically the pane re-anchors to the viewport (`position: fixed`;
`.field` starts below the header, so a field-relative top can never reach
the page top) with the B29 column re-derived at viewport scale —
`.field` spans 100vw minus body's side padding, `clamp(0.75rem, 2vw,
1.75rem)` a side (the first draft's flat-1.75rem-margin assumption came out
up to 5.3px narrow at 761vw and re-wrapped Come Say Hi! one line taller), so
`right` =
calc(1.2vw + 0.976 * clamp(0.75rem, 2vw, 1.75rem)) and `width` =
calc(20.5vw - 0.41 * clamp(0.75rem, 2vw, 1.75rem)) — and the
sheets' bottom line keeping the field's 2% pin as
`bottom: calc(clamp(0.5rem, 1.4vh, 1rem) + 2vh - 4px)` (the field's bottom
margin is body's own bottom padding, and 2% of the field's height; the
field's top edge sits 183.5–238.4px down across the desktop band, making
its 2% a ~4px constant, measured residual ≤0.4px against main). The
derivation and the measured residuals are commented at the rule. The board
anchors to the TOP of the page (the owner's in-chat ruling:
"the park party flier should anchor to the top of the page; leave come say
hi and give us a shout fliers alone") — the `.stage` moves from B29's
bottom-center origin to top-center (`top: 0; transform-origin: 50% 0`): the
scaled board hangs from the page top and grows downward into the space
above Come Say Hi!, and the two sheets below are untouched — their sizes
are the sheets' own content re-wrap, measured byte-identical to B29's
render at every sampled viewport. Measured outcome (agent-derived,
headless-Chromium bounding boxes, branch against main side by side): the
column's left/right/width reproduce B29's to ≤0.1px at
2560/1920/1440/1200/1000/761 vw (the first draft's fixed-1.75rem margin
assumption came out up to 5.3px narrow at 761vw and re-wrapped Come Say Hi!
one line taller — the clamp re-derivation is the fix); the sheets' bottom
line reproduces B29's within 0.2px; the board anchors to the page top at
every sampled viewport and straddles the header divider line wherever its
scaled height reaches it — 2560×1440 (513.3×529.0, top y=0 over the
rule at 178.9), 1920×1200 (382.1×393.8), 1440×900 (283.7×292.4), 1200×800
(142.3×146.6), 1000×956 (196.8×202.8), 761×960 (149.8×154.3) — at 1200×800
and 761×960 the board now renders at all where B29 recorded 0.0px and
9.7px (the fit envelope's zero-render band is gone; the board scales down
continuously with the space); its width never exceeds the column (the
owner's "it shouldn't even be growing wider than the 'COME SAY HI!' flier")
and nothing clips or overlaps — the photo and header text are untouched.
Desktop scroll stays zero at every sampled viewport; the phone run is
untouched (the pane dissolves to `display: contents`, which ignores
positioning, and the phone `.stage` rule re-pins its own top/origin). No
hex, token, or font changes, so `test/tokens.js` needs no assertion
rewrite. `docs/UIUX.md` §4.3 and its §5 element rows are amended in the same PR.

**Correction addendum (chat, 2026-10-15):** B30 contains near-duplicate paragraphs: compare lines 674–681 with 707–715 and 697–698 with 718–720. Annotate only; no text is deleted from the record.

**Source addendum:** https://github.com/AlastairZeved/Earp-Street-Park/issues/138; chat, 2026-10-08

### B31. Deploy is main — always; promotion is the `main:deploy` push and nothing else; no merge commits ever land on deploy and deploy never diverges from main (owner ruling in chat with the site's agent, 2026-10-08; corrects the deploy-branch divergence and the promotion precedent it was wrongly read from)

**Source:** owner, session chat 2026-10-08, transcribed verbatim (expletive
redacted at the owner's standing direction): "what deploy side [expletive
removed] merge commits? I have never once instructed merging to deploy,
ever, period. All work is on main. Always. Period." — the ruling arose in
the promotion of PR #139 (https://github.com/AlastairZeved/Earp-Street-Park/pull/139),
which landed the fix for issue #138
(https://github.com/AlastairZeved/Earp-Street-Park/issues/138) and exposed
deploy's un-sanctioned merge history; the correction
(https://github.com/AlastairZeved/Earp-Street-Park/pull/139's deployment)
is that PR's delivery.

**The record.** The `deploy` branch had carried merge commits ("Merge pull
request #131/#137 from AlastairZeved/main") authored under the owner's
account without the owner's instruction, and a promotion was executed as a
merge into deploy on the strength of that false precedent. Corrected: deploy
force-moved to main's exact SHA (tree verified identical before and after),
and the ruling is recorded so no agent reads the old commits as precedent.
All work lands on main; deploy exists only as the promotion target of
`main:deploy`; the promotion must verify deploy's SHA equals main's SHA and
its tree matches before reporting done. No hex, token, or UIUX value
changes, so `test/tokens.js` needs no assertion rewrite.

### B32. The "Come Say Hi!" flier is removed from the board entirely, the Palooza board takes its freed space, and the "GIVE US A SHOUT!" sheet gains a line above the form reading "If you see two guys out there working on stuff, come say hi! If not, drop us a message below." (issue #142, owner instruction)

**Source:** issue #142 (owner instruction), transcribed verbatim: "Remove the "COME SAY HI!" flier and it's copy entirely.

Park Party Palooza flier gains the extra vertical space.

For the "GIVE US A SHOUT!" flier, add a line above the form that reads:
"If you see two guys out there working on stuff, come say hi! If not, drop us a message below."" — https://github.com/AlastairZeved/Earp-Street-Park/issues/142

**The record.** The `.head-lines` Come Say Hi! flier markup is removed from
`.party-pane` — the flier, its `.say-hi` face, and its smallprint copy are
gone entirely. The pane's run is the **Park Party Palooza flier board** above
the **GIVE US A SHOUT!** sheet; the stage is the pane's flex-grow element, so
the board takes the flier's freed vertical space and B30's fit region now
runs from the page top down to just above GIVE US A SHOUT! (B25's arrangement
is amended accordingly). The added line joins the stories sheet's existing
species — the `.smallprint` class, weight 400 (B9), no new values. The base
`.head-lines` rules stay: the WHAT WE NEED flier (B23) is the same species.
The phone flier run drops the Come Say Hi! row. No hex, token, or font
changes, so `test/tokens.js` needs no assertion rewrite. `docs/UIUX.md`
§4.1/§4.3/§5 and `docs/PRD.md` §3 are amended in the same PR.

Measured outcome (agent-derived, headless-Chromium bounding boxes): the
board's stage box grows from B30's recorded 283.7×292.4 at 1440×900 to
283.7×468.9 — the flier's freed vertical space, exactly as the issue directs
— and 382.1×705.5 at 1920×1080 (was 382.1×393.8), 201.5×278.3 at
1024×768; the board keeps its page-top anchor and column width at every
sampled viewport, stops 19–20px (the family `--space-3`, the pane's own
`gap` — the removed flier carried the clearance as its own margins, so the
pane re-declares it) above the GIVE US A SHOUT! sheet's box, and neither
clips nor overlaps it; desktop scroll stays zero at every sampled viewport.
The phone flier run reads `needs / party / snap / week / plan / stories` —
the Come Say Hi! row is gone from the grid template.

**Source addendum:** https://github.com/AlastairZeved/Earp-Street-Park/issues/142

### B33. The hero paragraph loses the "whether it's picking up trash…" clause and the closing "If you have suggestions…" sentence (issues #143 and #145, owner instructions; amends B11's transcribed copy)

**Source:** issue #145 (owner instruction), transcribed verbatim: "Remove these lines from the header paragraph copy:

", whether it's picking up trash, weeding, or trying to get 311 to pick up the darn mattresses"

and 

"If you have suggestions, ideas, or wanna help us out, feel free to give us a shout if you see us or drop us a message with the form on this page."" — https://github.com/AlastairZeved/Earp-Street-Park/issues/145 (issue #143, https://github.com/AlastairZeved/Earp-Street-Park/issues/143, asks for the same final sentence's removal alone; #145's request supersedes it)

**The record.** The `.hero-line` copy now reads: "Hey, we're Rob and Brian.
We've been on the block a few years and we try to keep this old park on our
block clean. We love this park and we love that our little block has a place
like this for kids to play, so we'd like to pitch in a little more. This page
is what we're working on, what we're hoping to do, and what materials we're
on the hunt for to get it done." — the first sentence ends at "clean." with
the period (the removed clause's comma is taken with it, as B19's precedent
for copy deletions), the paragraph keeps B11's remaining sentences (with
B11's chat amendment, "this old park") and ends after "get it done." with
the period. The `STUB:hero-line` comment, the `.hero-line` class, and the
pinned `0.85rem`/weight-400 treatment (UIUX §3) are untouched; both issues
ask for copy removal only, so no layout, token, or font values change and
`test/tokens.js` needs no assertion rewrite. `docs/UIUX.md` and
`docs/PRD.md` quote no hero copy, so they need no edit.

**Source addendum:** https://github.com/AlastairZeved/Earp-Street-Park/issues/145; https://github.com/AlastairZeved/Earp-Street-Park/issues/143


### B34. The Park Party Palooza board is replaced wholesale by the owner's updated attachment — its interior composition (repositioned and resized small fliers, a new "Face Painting" flier, "Candy" renamed "Candy for the Kids", the emojis riding ON the fliers and two perched on the title's tape, the scattered fence emojis gone with the fence) ports verbatim, and the stage is TRANSPARENT — the site's own fence shows through (issue #146, owner instruction; supersedes B29's superseding note of issue #135, "background included")

**Source:** issue #146 (owner, ruling of record), transcribed verbatim: "Attached is a new HTML file to be used to replace the "Park Party Palooza & Fundraiser" flier. No sizing changes or anything, just updates to the flier in general and a new transparent background." — https://github.com/AlastairZeved/Earp-Street-Park/issues/146

And the owner's ruling in chat with the site's agent, 2026-10-08, on the
overlap the transcription renders (the attachment's small fliers clear under
its own Georgia stack, but under the site's Montserrat Alternates — the B23/
B26 standing font adaptation — three pairs collide: cocoa × candy, music ×
candy, faces × planters, the last covering 13 rendered px of "Face
Painting"), transcribed verbatim: "No overlapping fliers, spread them out to
space them appropriately within the component section, resize any to a
smaller flier if needed - but make sure the little fliers are all various
sizes, not uniform sizes."

The updated attachment (https://github.com/user-attachments/files/33211118/party-for-the-park-flier-website.html) removes the mockup's `--fence` ground color and `--fence-tile` WebP data URI entirely — the "new transparent background" the owner names. The later ruling wins: the stage ships with no `background-color` and no `background-image`, and the site's own fence shows through the board, as the superseded PR #134 reading had it.

**The record.** The board's interior is re-transcribed from the updated attachment, byte-for-byte except three things: the two standing adaptations (the mockup's `--font-display`/`--font-body` names resolve through the site's tokens per B23/B26, and the smallprint's `text-shadow: none`) and the chat ruling's re-space of the small fliers. First transcription verbatim, the small fliers carried the attachment's positions and sizes — but under the site's Montserrat Alternates three pairs collided (cocoa × candy, music × candy, faces × planters, the last covering 13 rendered px of "Face Painting"); the attachment's own Georgia stack clears every pair. The owner ruled the collision out in chat (Source above): the fliers are re-spaced within the 850×876 board, at measured non-overlap at 1440/1200/1000/2560 vw — Baked Goods 25px/14px 22px at 562/left 66; Bobbing for Apples 32px/17px 27px at 556/right 40; Hot Chocolate 20px/11px 17px at 776/left 56; Good Tunes 26px/14px 22px at 768/right 40; Face Painting 28px/15px 24px at 668/left 420 — new, and joining the single-tape group; Mulch the Planters 23px/12px 19px at 682/left 60; Candy for the Kids 19px/10px 16px at 772/left 290. The seven small fliers' faces are all distinct sizes (19–32px), per the ruling — no uniform sizes. Measured clearances in board space: baked→bobbing 41px, planters→faces 42px, cocoa→candy 13px, candy→music 17px; zero bounding-box overlaps at every sampled desktop viewport. The emojis ride on the fliers (`.tag-emoji`) and two perch on the title's tape (`.tape-emoji`), replacing the fifteen scattered fence emojis, which go with the fence; the title flier's pumpkins JPEG art is unchanged (the attachment's data URI is byte-identical to the shipped one); the attachment's vestigial `.fall-art svg` rule (no matching markup) ships as-is, verbatim. The site's fit mechanics are untouched — B30's fit region, scale-to-fit, top anchoring and horizontal centering all stand ("no sizing changes or anything" reads on the board's fit on the site, not on the attachment's own interior values). `docs/UIUX.md` §4.3 is amended in the same PR. No token or hex changes — `test/tokens.js` needs no assertion rewrite; no record-space changes — `test/records.js` needs none.

### B35. The Park Party Palooza flier board is removed entirely — all of its little fliers and all of its emojis go with it — and the owner's attached title-only flier takes its place in the header pane, anchored to the right of the page at the top right, above the header border line, scaled to fit the height of the header to the border line; on phone the flier stacks underneath the header and the header paragraph (issue #151, the owner's ruling of record, with in-chat rulings; supersedes B29/B30/B32/B34's board render)

**Source:** issue #151 (owner, ruling of record), transcribed verbatim:
"The "Park Party Palooza" flier and all of its little fliers and emojis all
need to be removed and replaced with the attached title-only flier. This
flier is to be positioned in the header pane, anchored to the right of the
page at the top right, above the header border line and scaled to fit the
height of the header to header border line." (the attachment:
party-for-the-park-flier-banner.html,
https://github.com/user-attachments/files/33231293/party-for-the-park-flier-banner.html) —
https://github.com/AlastairZeved/Earp-Street-Park/issues/151

And the owner's rulings in chat with the site's agent, 2026-10-08,
transcribed verbatim: on scale — "Uniform scale off header height only" (one
factor, no separate width cap); on the anchor — "B25 flier column's right
edge (1.2vw + body padding)"; on phone — "on phones, the flier should be
stacked underneath the header and header paragraph; "Earp Street Park" and
the accompanying paragraph."; and on the two measured collisions the
transcription's render raised — the flier's opaque paper covering the ends
of the hero paragraph's lines at viewports below ~1440vw (2 lines at
1200×800, 3 at 1000×956, 4 at 761×960; zero at 1440×1000 and 2560×1200),
which collides with B30's "never overlapping the header text" — "keep height
fit and accept the coverage at narrower viewports."; and the attachment's
−1° tilt dipping the flier's bottom-left corner ~4.6px below the header
border line at 1440×1000 — "I accept the rotation of the tilted paper if it
overlaps the header border line a scoche."

**The record.** The board is gone: the seven small fliers, the story flier,
every `.tag-emoji` and `.tape-emoji`, the whole `.party-pane`/`.party-stage`/
`.stage` CSS — removed. GIVE US A SHOUT! returns to its own B25 pins
(`right: 1.2%; bottom: 2%; width: 20.5%` on the field), measured back at its
pre-board position. The title-only flier is transcribed from the owner's
attached banner cut into the header pane: `.flier-banner`, absolutely
positioned in `.board-head` (the header gains `position: relative`), `top: 0`
to `bottom: 0` — the header's own height, page-top line to the `.head-rule`
line (the rule is the header grid's last row) — `right: calc(1.2vw + 0.976 *
clamp(0.75rem, 2vw, 1.75rem))` (the B25 column's shared right edge, B30's
viewport-scale re-derivation), `width: 0` as an anchor line the flier hangs
to the left of. The flier keeps the attachment's width (700px) and −1° tilt,
`transform-origin: 100% 0`, anchored top right; its top offset is the tape
strips' own 0.8rem overhang, so the tape's top edge sits on the header's top
line. One uniform scale factor off the header's height,
`scale(tan(atan2(calc(100cqh - 0.8rem), 294px)))` (container-query units,
agent-derived mechanic — 294px is the flier's measured natural height at its
700px width in the shipped render, with Montserrat Alternates), gated in the
file's own `@supports (container-type: size)` pattern with the file's
hidden-fallback for browsers without container queries. Interior values —
paddings, type sizes, colors, the pumpkins JPEG data URI (byte-identical to
the one B29 shipped), the two tape strips, the `.fall-art` rules including
the attachment's vestigial `.fall-art svg` (no matching markup) — transcribe
verbatim except the standing adaptations: the fonts resolve through the
site's tokens (B23/B26), the smallprint's `text-shadow: none` (B34's), the
h1 sheds the header h1's cream ink/text-shadow/nowrap for the attachment's
own ink, and the attachment's two `.flier--title` placement blocks (its
centered-page and absolute page variants) are superseded by the ruled
placement — top right, tape on the header's top line, box bottom on the
border line. The owner accepts the tilted paper's corner overlapping the
border line (Source above) — the scale fits the un-rotated box, and the
rotation's dip is the accepted scoche. The owner accepts the coverage of the
hero paragraph's line ends at narrower viewports (Source above) — B30's
"never overlapping the header text" is superseded for the banner by the
height-fit ruling; the header text keeps its 21.7% right boundary (B30's
`margin-right` stands, unchanged). On phone (≤760px) the banner joins the
header grid as its own row under the lead ("banner banner" under
"lead lead"), position static, full-width at the flier's own 700/294 aspect,
width-scaled by one `tan(atan2(100cqw, 700px))` factor, origin 0 0 — the
owner's stacking ruling. `docs/UIUX.md` §4.3/§5 are amended in the same PR.
No token or hex changes — `test/tokens.js` needs no assertion rewrite; the
record space gains this entry — `test/records.js` reads B1..B35.

**Measured outcome** (agent-derived, headless Chromium bounding boxes, the
numbers recorded so a future ruling measures against the render, not prose):
the banner's bottom edge equals `.head-rule`'s bottom at every sampled
viewport (139.1 == 139.1 at 1440×1000; 158.9 == 158.9 at 1000×956; 136.3 ==
136.3 at 1200×800; 170.8 == 170.8 at 761×960; 141.1 == 141.1 at 2560×1200);
the flier's tape top edge sits on the banner's top (the header's top line);
the flier's right edge rides the B25 column's right edge within the
rotation's ~2px bounding swing. Scale factors measured 0.382 at 1440×1000
and 1200×800, 0.451 at 1000×956, 0.492 at 761×960, 0.382 at 2560×1200 —
header height is the fit region's whole driver. Hero-paragraph coverage
(the accepted ruling): zero covered lines at 1440×1000, 1440×700 and
2560×1200; 2 at 1200×800; 3 at 1000×956 and 900×700; 4 at 761×960. The
tilted bottom-left corner dips ~4.6px below the rule bottom at 1440×1000
(the accepted scoche). Desktop scroll stays zero at every sampled viewport
(`scrollHeight == innerHeight`). On phone at 390×844 the banner prints under
the hero paragraph (hero bottom 224.3, banner top 271.0), full-width at
natural aspect (366.0px wide, scale 0.523), WHAT WE'VE DONE below at 895.2.

**Superseding note** (the owner's ruling in chat with the site's agent,
2026-10-08; supersedes the "keep height fit and accept the coverage at
narrower viewports" chat ruling above — appended, never edited away).

**Source:** the owner in chat with the site's agent, 2026-10-08, transcribed
verbatim: "close but nope. Wrap the header paragraph's text earlier so it
doesn't go underneath the flier." (no link — session chat).

**The record.** The hero paragraph wraps at the header's halfway line:
`.hero-line` takes `margin-right: 50%` (was B30's 21.7%). The value is
measured: the clearing margin bands — the margins at which every hero glyph
line clears the flier's bounding box, layout settled, three stable reads —
are 49–52% of the header at 900vw, 43–65% at 1000vw, 31–75% from 1200vw up,
and 50% clears at 1600/2000/2560vw; one value threads every band. Below
~880vw no wrap boundary clears: each extra wrap line grows the flier (its
scale rides the header's height) ~48px while the text retreats ~24px per
step — measured exhaustively at 761/800/880 out to 80% margins, the gap
never closes; there the closest boundary ships and some line ends still run
under. `docs/UIUX.md` §4.3 is amended in the same PR.

**Measured outcome** (agent-derived, headless Chromium, settled layout):
glyph clearance (flier bounding left − rightmost hero glyph) at margin 50%:
+26px at 900×960, +87px at 1000×960, +248px at 1200×960, +340px at 1440×960,
+429px at 1600×960, +677px at 2000×960, +1205px at 2560×960; residual
coverage at 761×960 (9 lines), 800×960 (8), 880×960 (4) — the unavoidable
band. Desktop scroll stays zero at every sampled viewport.

### B36. An on-load pop-up shows the Park Party Palooza flier — the owner's pop-up mockup transcribed as the page's own fixed overlay, dismissed by the ✕ or by the backdrop through ONE visually-hidden checkbox (zero JS, B16); it shows on every visit and is desktop-only (issue #150, the owner's ruling of record, with in-chat rulings)

**Source:** issue #150 (owner, ruling of record), transcribed verbatim: "Add a pop-up window to the site that appears when the page loads, showing the **Park Party Palooza & Fundraiser** flier.

A full working mockup already exists outside the repo at:
`Documents/Strombolis-workshop/Earp-Street-Park/Earp-Street-Park/party-for-the-park-flier-popup.html`

… the flier board renders inside a 480×535 framed pop-up card with a rust-outlined border and a rust "✕" close button in the top-right corner." — and the issue's constraints of record, transcribed verbatim: "Repo law bans JavaScript (B16: the page ships zero `<script>` tags) — the mockup's `<script>` block cannot ship as-is, the CSS-only close variant above is the compatible route."; "The pop-up reappears on every reload; without JS there is no \"already seen\" memory."; "All styles must come from the existing species/palette per site law; no new fonts, colors, or components beyond what the pop-up chrome itself needs (backdrop, card frame, close button)."; "Emoji palette on fliers is fixed: pumpkins 🎃, ghosts 👻, leaves 🍂 only." — https://github.com/AlastairZeved/Earp-Street-Park/issues/150

And the owner's rulings in chat with the site's agent, 2026-10-09, on the questions the issue's "Open items for the owner" and the codebase raised, transcribed verbatim: on the pop-up's relation to the board removed by B35 — "It's not the same composition it's a different file entirely, this is the pop up version and different. And yes, it's a pop up."; on the show cadence — "Show on every visit; you remove it with a one-line follow-up edit after the event (Oct 17)"; on the close behavior — "Both — the ✕ button and clicking the backdrop close it"; on the chrome colors — "Existing tokens only — backdrop as a documented dark rgba, close button plain --rust, drop the #7f3811 hover shade (no new hex, no §2 amendment)"; and, on the pop-up's phone behavior, correcting an earlier choice — "make it hidden on mobile, desktop only".

**The record.** The pop-up is a fixed overlay, not a board object: `.popup-overlay` (`position: fixed; inset: 0; z-index: 1000`, backdrop `rgba(20,17,12,.62)`) centres a `.popup` card — 480×535, `--paper`, `border: 6px solid var(--ink)`, `outline: 2px solid var(--rust)` at `-11px` offset, `box-shadow: 0 24px 60px rgba(0,0,0,.55)`, `overflow: hidden`. Zero JS (B16): the close control `.popup-close` (40×40, `--rust` fill, `--paper` ✕) and a full-bleed `.popup-backdrop` label are both `<label for="popup-toggle">` for one visually-hidden checkbox; `.popup-toggle:checked ~ .popup-overlay` sets `display: none`, so the ✕ and a backdrop click both dismiss it (Escape is not achievable without JS and is dropped). `.popup-stage` (850×876, the mockup's own board composition) is centred and cover-fit by `scale(0.611)`. Inside it the flier species (`.popup-flier`: `.note` paper, `0 8px 20px rgba(0,0,0,.4)` shadow, the two tape strips `rgba(236,227,199,.78)`, B5) carries the title flier (700px, −1°), the story flier, and the seven small fliers ("Baked Goods", "Bobbing for Apples", "Hot Chocolate", "Good Tunes", "Face Painting", "Mulch the Planters", "Candy for the Kids"); under the site's font three pairs collided, so the small fliers are re-spaced to zero bounding-box overlap and "Candy for the Kids" resized smaller — the sizes 16/20/23/26/28/30/32px all distinct — per B34's standing ruling ("No overlapping fliers ... resize any to a smaller flier if needed ... make sure the little fliers are all various sizes, not uniform sizes"). Emoji ride on the fliers (`.popup-tag-emoji`) and two perch on the title's tape (`.popup-tape-emoji`); the palette is 🎃 👻 🍂 only. Fonts resolve through §3.1's single family (B26); the chrome introduces no new hex — the attachment's darker-rust hover shade is dropped (the owner's ruling). The pop-up is **desktop only**: `.popup-overlay` is `display: none` at ≤760px (the owner's ruling). `docs/UIUX.md` §2.4/§4/§5/§6/§8 and `docs/PRD.md` §4 are amended in the same PR; no new hex ships, so `test/tokens.js` needs no assertion rewrite; the record space gains this entry — `test/records.js` reads B1..B36.

**Measured outcome** (agent-derived, Chromium bounding boxes, this branch's render): the card is 480×535 and centred at every sampled desktop viewport (1440×900, 1920×1200, 1280×800, 1000×700, 1366×768); the seven small fliers show zero bounding-box overlaps and no flier clips the card interior at every sampled viewport; the ✕ and the backdrop both set the overlay to `display: none`; with the pop-up dismissed the board is unchanged (`scrollHeight == innerHeight`; the B35 banner and the stories sheet both present); at 390×844 the overlay is `display: none` (desktop-only).

**Source addendum:** https://github.com/AlastairZeved/Earp-Street-Park/issues/150; chat, 2026-10-09

### B37. The Send button prints underneath the "What's on your mind?" field, the story field reclaims the button's horizontal space, and the GIVE US A SHOUT! flier grows vertically to fit (issue #155, owner instruction; supersedes #74's Send-row arrangement)

**Source:** issue #155 (owner instruction), transcribed verbatim: "In the
formspree form, we need to move the submit button to underneath the \"What's
on your mind\" entry. Then \"What's on your mind\" section can reclaim that
horizontal space. Give the flier more vertical space to fit the button where
needed." — https://github.com/AlastairZeved/Earp-Street-Park/issues/155

**The record.** The Send button leaves the story field's row — #74's
beside-arrangement ("this is what buys #75 its room") is superseded — and
prints underneath the textarea, and the story field takes the form's full
inner width. The button keeps its own box values untouched (B4's "Send"
label, B12's 700 weight, `padding: var(--space-2) var(--space-3)`): natural
width, left aligned, `margin-top: var(--space-2)` — the phone render's own
recipe (`.field-row--send { display: block }`), now the single construction
at both breakpoints, with the phone block re-pinning it as usual (the
B18/B25 pattern). The GIVE US A SHOUT! sheet grows vertically to fit the
button: its height is content-driven (bottom 2% pin; #56: never a scroll
region) and the moved row adds one button height plus one space-step. The
Name/Email pair, the B6 `min-height: 4rem` textarea floor, and the sheet
species are untouched. No hex, token, or font changes, so `test/tokens.js`
needs no assertion rewrite.

**Measured outcome** (agent-derived, headless Chromium bounding boxes,
branch against main): the button prints below the textarea with 11.5px of
air (the `--space-2` gap in the −0.3° frame) at every sampled viewport, its
left edge on the textarea's; the field reclaims the row's full width —
84.1px at 761vw (was 26.3px beside the button), 179.7 at 1247 (was 85.7),
218.1 at 1440 (was 124.1), 316.4 at 1920 (was 222.4). The flier grows
exactly 60.0px taller at every sampled width (48.4px button + the rendered
11.5px gap — the `--space-2` margin in the −0.3° frame):
568.7px at 761vw, 498.6 at 1247, 446 at 1440, 403.8 at 1920. The growth
takes the fence air above the sheet (the right pane holds no other sheet
since B35): air above it runs 152.1px at 761×960, 221–270px at 1000–1440,
503.5px at 1920×1080, and at 761×800 the sheet's box top meets the
`.head-rule`'s bottom (−0.3px contact — the same clearance standard B17
accepted); below ~800px of viewport height at 761vw the sheet rides up over
the header rule with no scroll fallback (the fit floor moves from main's
~740px to ~800px — the extra vertical space the ruling grants, recorded so
a future edit measures against the render). The button prints 45.1px inside
the sheet's bottom edge at every sampled viewport. Desktop scroll stays
zero at all seven sampled viewports (`scrollHeight == innerHeight`).

### B38. A minimal `sitemap.xml` and a `robots.txt` join the repository — the one canonical page is indexed and the robots block points crawlers to the sitemap (issue #158, owner decision)

**Source:** issue #158 (owner decision), transcribed verbatim: "earp-street-park.netlify.app currently ships no `sitemap.xml` and no `robots.txt`. Adding both would give crawlers a canonical index URL rather than forcing link discovery." and the owner's proposal of record, transcribed verbatim: "1. Add a minimal `sitemap.xml` listing the single canonical page (`https://earp-street-park.netlify.app/`). 2. Add `robots.txt`:

User-agent: *
Allow: /

Sitemap: https://earp-street-park.netlify.app/sitemap.xml

3. Confirm both serve with `text/xml` / `text/plain` and don't trip the shipped `_headers`/CSP." — https://github.com/AlastairZeved/Earp-Street-Park/issues/158

**The record.** Two new files at the repository root, added by this ruling (B2: the repo gains no file type beyond what a ruling adds — `.xml` and `.txt` are new here):

- `sitemap.xml` — a minimal single-page sitemap: the `<?xml version="1.0" encoding="UTF-8"?>` declaration over an `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">` with one `<url>` whose `<loc>` is the canonical `https://earp-street-park.netlify.app/` (trailing slash, exactly as the issue writes it). No `lastmod` or other metadata — the issue says "minimal", and the site is one static page.
- `robots.txt` — the owner's block verbatim:
  ```
  User-agent: *
  Allow: /

  Sitemap: https://earp-street-park.netlify.app/sitemap.xml
  ```

No `index.html`, token, or hex change, so `test/tokens.js` needs no assertion rewrite; the record space gains this entry, and `test/records.js` reads B1..B38. The ruling names no `UIUX.md`/`PRD.md` section, so neither is amended — these are crawler files, not product surfaces or rendering values.

Item 3 (the serve/MIME confirmation) is a deploy-time check, not a code change. The shipped `_headers` applies `/*` to every response, but its CSP is a browser-rendering control that crawlers ignore when fetching `robots.txt`/`sitemap.xml`, and B28's `X-Content-Type-Options: nosniff` acts only on script/style MIME types, not on `text/plain` or XML. Netlify serves `.txt` as `text/plain` and `.xml` as `application/xml` (Google accepts `application/xml` for sitemaps). The served MIME types are verified on promotion (B10: manual `git push origin main:deploy`); the agent runs no Netlify command. The issue's own framing — "harmless, but the lowest priority of the three sites", "Skipping Netlify deploy-preview URLs" — is recorded verbatim in the Source above.

**Source addendum:** https://github.com/AlastairZeved/Earp-Street-Park/issues/158

**Correction addendum (chat, 2026-10-15):** The record says "(B2: the repo gains no file type beyond what a ruling adds …)". That is AGENTS.md's draft paraphrase, not B2's text. B2 says only "the repo gets no .py file".

### B39. Netlify publishes only the site files from `site/` (issue #170, owner ruling)

**Source:** issue #170 (owner ruling), transcribed verbatim: "Publish only the site files." — https://github.com/AlastairZeved/Earp-Street-Park/issues/170

**The record.** The public site files (`index.html`, `fonts/`, `_headers`, `robots.txt`, and `sitemap.xml`) live under `site/`. The root `netlify.toml` sets `site` as the publish directory. Repository documentation, tests, agent instructions, and GitHub workflow files remain outside it. `test/tokens.js` reads `site/index.html`; `AGENTS.md`, `docs/PRD.md`, and `docs/UIUX.md` describe the published site location. The site remains promoted by the owner from `main` to `deploy` under B31.

### B40. “Allow dated chat citations as a narrow exception; update `AGENTS.md` and the test to accept a dated chat source or a link.” (issue #164, owner ruling)

**Source:** issue #164, owner ruling in a comment, transcribed verbatim: “Tighten the test and add links—or a dated-chat attribution convention—as append-only addenda to the 11 entries.” “Use `chat, YYYY-MM-DD` for chat-sourced entries that have no linkable source; keep any existing issue/PR links.” “Allow dated chat citations as a narrow exception; update `AGENTS.md` and the test to accept a dated chat source or a link.” — https://github.com/AlastairZeved/Earp-Street-Park/issues/164

**The record.** `AGENTS.md` permits `chat, YYYY-MM-DD` for chat-sourced rulings with no linkable source and keeps existing issue/PR links. `test/records.js` requires a link or dated-chat attribution in the first Source paragraph or an append-only Source addendum. Append-only Source addenda are recorded on B17, B19, B21, B23, B28, B29, B30, B32, B33, B36, and B38.


### B41. Retire the three stale STUB fill-point markers, keeping only STUB:stories-submit (issue #166)

**Source:** issue #166 (owner instruction in chat, 2026-10-15), transcribed verbatim: "Retire them — delete the three outdated STUB notes (hero, week-entry date, week-entry body), keep only the accurate one about the "Send" button." — https://github.com/AlastairZeved/Earp-Street-Park/issues/166

**The record.** Deleted `<!-- STUB:hero-line — … -->` above the `.hero-line` paragraph and `<!-- STUB:week-entry-1-date — … -->` / `<!-- STUB:week-entry-1-body — … -->` flanking the 9/2/2026 week entry in `site/index.html`. Kept `<!-- STUB:stories-submit — the button label -->` beside the `Send` button (still accurate per B4). No other comment, copy, or markup touched. `grep -c 'STUB:' site/index.html` returns 1. No token, hex, or UIUX change, so `test/tokens.js` needs no assertion rewrite; the record space gains this entry — `test/records.js` reads B1..B41.

### B42. Cleanup 8/11: remove the listed dead CSS and hooks, rename misleading identifiers, simplify the phone grid, retain `.note` transitions, and measure before changing the heading margin (issue #167, owner ruling)

**Source:** the owner, in session chat, 2026-10-15, selected “Remove the listed dead CSS”; “Remove all three hooks”; “Rename them”; “Simplify the grid rows and remove the duplicate rules”; “Keep it as intentional sheet movement”; and “Measure first; remove only if the heading stays clear, otherwise keep it”. On external links, the owner selected “Remove it anyway; no internal links exist” — chat, 2026-10-15.

**The record.** Removed the dead CSS listed in R1, including the phone scrap-stock rules, unused markup hooks in R2, and renamed the misleading identifiers in R3: `.head-lines` to `.needs-flier`, `.head-lines--needs` to `.needs-list`, `.say-hi.flier` to `.needs-heading`, `.cmp` to `.photo-mat`, `.cmp-stage` to `.photo-mat-stage`, `--stories-row` to `--needs-row`, `--font-display` to `--font-heading`, and `--font-stub` to `--font-entry-date`. The phone grid uses one-token area rows without a column gap, and the duplicated phone Send-button rules are removed (R5). `.note` transitions remain as intentional sheet movement (R6). The `.board-head h1` margin is left unchanged in this PR pending the separate R4 clearance measurement. `docs/UIUX.md` §2.3/§2.4 and §3/§4/§5 are updated; `test/tokens.js` guards the removal of `#ece1c8` and `#332c20`. `AGENTS.md` fact 7 records the authorized scope.

**R4 measurement addendum (issue #167):** At 900×900, 1200×900, and 1440×900, Chromium measured the h1 glyph-to-flier clearances at 159.6px, 453.3px, and 727.1px. Removing the former `margin-right: 21.7%` leaves the heading glyph and flier boxes unchanged at all three widths, preserving those clearances; the conditional instruction therefore permits removal. The `.board-head h1` margin rule is removed in the separate R4 change.

### B43. The shared desktop tape rules are consolidated; the two title-flier definitions remain separate (issue #168, owner ruling)

**Source:** the owner, in session chat, 2026-10-16, transcribed verbatim: “Consolidate shared tape rules.” “Keep the copies (Recommended) — preserve separate attachment transcriptions.” — https://github.com/AlastairZeved/Earp-Street-Park/issues/168

**The record.** The desktop tape pseudo-elements on `.note`, `.needs-flier`, `.flier-banner .flier`, and `.popup-flier` share one grouped base recipe and shared left/right placement rules. The phone override groups `.note` and `.needs-flier` at their existing phone values; the lead sheet and snapshot variants remain separate. The header title flier's CSS/markup and the pop-up title flier's CSS/markup remain separately defined. `docs/UIUX.md` §4.1, §4.3, and §4.4 record these shared tape declarations and separate title-flier transcriptions. No rendered values or markup change; the issue's required before/after screenshots verify pixel identity at the specified viewports and states.

### B44. `site/index.html` change-history comments use present-tense reasons with ruling citations; comments for unrecorded rulings #59, #63, and #73 remain unchanged until those rulings are recorded (issue #169, owner ruling)

**Source:** issue #169, owner ruling in session chat, 2026-10-16, transcribed verbatim: “Option 2: Present tense + ruling ID; no “was X” text; history stays in DECISIONS.md” and “Leave those comments unchanged until their rulings are recorded” — https://github.com/AlastairZeved/Earp-Street-Park/issues/169

**The record.** `AGENTS.md` instructs that `site/index.html` change-history comments use present tense, explain why the current value is what it is, and cite the ruling as `#issue (B<n>)`; Git and `DECISIONS.md` hold the history. Live-warning comments remain verbatim. Comments for issues #59, #63, and #73 remain unchanged until their rulings are recorded. The in-scope B-backed change-history comments are rewritten in present tense in this PR; no CSS, markup, or rendered value changes.

### B45. The title pane's height is reduced: the grid gap is `--space-2`, the h1 line-height is 1.1, and the hero max-width is 72em (issue #59, owner-authored outcome)

**Source:** issue #59, the owner's closure comment, transcribed verbatim: “Grid areas cut from four rows to three: `h1 h1 / hero hero / rule lines / sayhi lines` -> `h1 lines / hero lines / rule rule`; gap `--space-3` -> `--space-2`; h1 `line-height` ~1.49 -> 1.1; hero `max-width` 58em -> 72em so it stays on one line at wide viewports.” — https://github.com/AlastairZeved/Earp-Street-Park/issues/59

**The record.** The title pane uses three grid rows (`h1`, `hero`, `rule`), with a `--space-2` gap, h1 `line-height: 1.1`, and hero `max-width: 72em`. These are the current values described by the issue's owner-authored outcome.

### B46. The Come Say Hi flier sits at the field's bottom-right, flush with the plan sheet; the plan sheet top aligns with What We've Done (issue #63, owner-authored outcome)

**Source:** issue #63, the owner's closure comment, transcribed verbatim: “The Come Say Hi flier block moved out of the header into the field, pinned bottom-right (position: absolute; right: 1.2%; bottom: 2%), flush with the plan sheet's right edge; plan sheet top stays in line with What We've Done (height calc(96% - 96px)).” — https://github.com/AlastairZeved/Earp-Street-Park/issues/63

**The record.** The flier's field pin is bottom-right at `right: 1.2%` / `bottom: 2%`, with its right edge flush to the plan sheet. The plan sheet top aligns with What We've Done. Later rulings alter which component occupies the flier slot; the comments below describe the present layout and cite the current placement rulings too.

### B47. The hero passage is 0.85rem at every viewport, matching the site's existing small-text size (issue #73, owner ruling)

**Source:** the owner's 2026-09-30 ruling in issue #73, transcribed verbatim with expletives redacted at the owner's standing direction: “There is no smaller hero size. It's a [expletive removed] title on a flier, just like all the other titles on the [expletive removed] fliers. it should just match what we've already [expletive removed] used everywhere else.” The owner's closing comment states: “`.hero-line` renders **13.6px (0.85rem, exact)** at every measured viewport” and “Phone `0.9rem` override deleted.” — https://github.com/AlastairZeved/Earp-Street-Park/issues/73

**The record.** `.hero-line` uses the site's existing small-text size, `0.85rem`, as a flat value at desktop and phone. The phone override is absent; the dark-theme color rule is unchanged.

### B48. Record the owner outcomes from issues #59, #63, and #73 and rewrite their comments to cite those rulings (issue #169, owner ruling)

**Source:** owner, session chat, 2026-10-16, transcribed verbatim: “Yes — record all three and rewrite the comments” — https://github.com/AlastairZeved/Earp-Street-Park/issues/169

**The record.** B45, B46, and B47 record the owner-authored outcomes from #59, #63, and #73. The corresponding `site/index.html` comments now use present-tense reasons with `#issue (B<n>)` citations. `AGENTS.md` no longer carries B44's temporary exception for those issues. No CSS, markup, or rendered value changes.

### B49. The on-load Park Party Palooza pop-up is removed entirely — its overlay, card, fliers, emoji, close control, and every line of its CSS and markup — and the header pane's title flier stays (issue #184, owner ruling; supersedes B36)

**Source:** issue #184 (owner, ruling of record), transcribed verbatim: "It's time to remove the event pop-up for the Park Party Palooza that loads on the landing page. Remove it entirely, no reason to keep any of its code or anything since the event has now passed.

This PR does not include removing the flier from the upper right hand corner of the web page, it may remain for now." And the owner's rulings in chat with the site's agent, 2026-10-18, transcribed verbatim from the owner's selected answers: on the record — "Yes, add B49"; on the pop-up's documentation in `docs/UIUX.md` and `docs/PRD.md` — "Delete completely"; on the header flier — "Leave it untouched".

**The record.** `site/index.html` no longer carries the B36 pop-up: the `#popup-toggle` checkbox, `.popup-overlay` and everything inside it, every `.popup-*` rule, the phone rule that hid it, and the `.popup-flier` members of the B43 grouped tape recipe are deleted. The B35 header-pane title flier (`.flier-banner`) is unchanged. `docs/UIUX.md` drops §4.4 and the pop-up's §2.4 shadow/backdrop rows, §3 bold-weight entries, §4.1/§4.3 B43 references, §5.1 pin row, §6 focus bullet, and §8 radius; `docs/PRD.md` §4 drops item 8. `AGENTS.md` fact 4 and the byte counts in `AGENTS.md` and `docs/PRD.md` are updated to match.

**Source addendum:** https://github.com/AlastairZeved/Earp-Street-Park/issues/184; chat, 2026-10-18

### B50. A 10/17/2026 entry is added at the top of What We've Done, the owner's copy verbatim (issue #185, owner instruction)

**Source:** issue #185 (owner instruction), transcribed verbatim: "In the "What We've Done" section, we need a new entry added as written below:

"10/17/2026
We raised $43 from the Park Party Palooza and mulched all 4 planters! That's enough money to buy new wood for one of the benches (and some paint!) and we couldn't be prouder. Thanks so much to all who came out with us!!!"" And the owner's rulings in chat with the site's agent, 2026-10-18, transcribed verbatim from the owner's selected answers: on the record — "Yes, add B50"; on the apostrophe in "That's" — "Exactly as typed". — https://github.com/AlastairZeved/Earp-Street-Park/issues/185

**The record.** `#panel-week` gains one `.entry` above the 9/25/2026 entry (the sheet lists newest first): an `.entry-date` reading `10/17/2026` and one `<p>` carrying the owner's sentence verbatim, straight apostrophes included. The entry joins the existing entry species — no new class, rule, token, or hex — so `test/tokens.js` needs no assertion rewrite and `docs/UIUX.md` needs no edit; `docs/PRD.md` §3 quotes no entry copy. The byte counts in `AGENTS.md` and `docs/PRD.md` are updated to match. The record space gains this entry — `test/records.js` reads B1..B50.

**Source addendum:** https://github.com/AlastairZeved/Earp-Street-Park/issues/185; chat, 2026-10-18

### B51. The three deploy-side promotion merge commits (#154, #157, #190) are kept for the git record and merged into main, so deploy is again an ancestor of main (issue #192, owner instruction)

**Source:** owner, session chat 2026-12-21, transcribed verbatim: "deploy having 3 merge commits not on main is a problem. Can you open a new issue for it and create a new branch to merge them. I will review and merge once complete." And, choosing between keeping the commits and B31's force-move precedent, transcribed verbatim from the owner's answer: "keep them for the git record". — https://github.com/AlastairZeved/Earp-Street-Park/issues/192

**The record.** `deploy` had diverged from `main` by three merge commits that the merge button created when PRs from `main` into `deploy` were merged: `f86fc76` (#154, 2026-10-09), `adcc563` (#157, 2026-10-10), and `c94f3e0` (#190, 2026-10-18). Each one's tree is byte-identical to its `main` parent, so none of them carries content of its own. They are kept as git's record of what was live and when, and `origin/deploy` is merged into `main` with a merge commit, so `main` changes no file and the next `git push origin main:deploy` fast-forwards. B31's force-move precedent (deploy reset to main's SHA) was offered to the owner as the alternative and was not chosen for these three commits. No `site/` file, hex, token, or UIUX value changes, so `test/tokens.js` needs no assertion rewrite. The record space gains this entry, and `test/records.js` reads B1..B51.

**Source addendum:** https://github.com/AlastairZeved/Earp-Street-Park/issues/192; chat, 2026-12-21

### B52. B31's "no merge commits ever land on deploy" is narrowed: nothing is ever merged into deploy, no PR is ever opened against deploy, and merge commits already on main travel with the `main:deploy` push (issue #192, owner ruling, signed and dated; amends B31)

**Source:** owner, session chat 2026-12-21, transcribed verbatim, in order: "Got it, Let's amend B31 and sign and date it"; then, from the owner's selected answers, "One-time exception only" and, on placement, "New B52 in PR #193 (Recommended)"; then, superseding the one-time exception, "No, B52 should rule on the wording. Narrow the wording."; then the owner's selected answer "Ban merges and PRs (Recommended)", which carried the ruling text: "Nothing is ever merged into deploy, and no PR is ever opened against deploy. Deploy moves only by the main:deploy fast-forward push; merge commits already on main travel with it." — https://github.com/AlastairZeved/Earp-Street-Park/issues/192

**Signed:** owner (AlastairZeved), 2026-12-21.

**The record.** B31's text is unchanged, because the record is append-only. Its clause "no merge commits ever land on deploy" is narrowed by this entry, because read literally it was broken by every promotion: `main` carries a "Merge pull request #…" commit for each merged PR, and the `main:deploy` push carries those onto `deploy`. The rule as narrowed is the owner's ruling text above. The rest of B31 stands: deploy is main, promotion is the `main:deploy` push and nothing else, deploy never diverges from main, and a promotion verifies that deploy's SHA equals main's before it is reported done. All three divergences B51 records (#154, #157, #190) were PRs opened against `deploy` and merged into it, which this ruling now names. The one-time exception the owner first chose is replaced, as the selected answer stated: PR #193 merges into `main`, not `deploy`, so its merge commits reach `deploy` lawfully by the fast-forward push. No `site/` file, hex, token, or UIUX value changes, so `test/tokens.js` needs no assertion rewrite. The record space gains this entry, and `test/records.js` reads B1..B52.

**Source addendum:** https://github.com/AlastairZeved/Earp-Street-Park/pull/193; chat, 2026-12-21

### B53. A 12/20/2026 entry is added at the top of What We've Done, the owner's copy verbatim (issue #194, owner instruction)

**Source:** issue #194 (owner instruction), transcribed verbatim: "Dated 12/20/26; Add an entry with this text: "We hope everyone has a wonderful holiday, especially all of our wonderful neighbors on our Earp Street. We have the new wood from the fundraiser, so we'll have one of those benches repaired and painted as soon as we've all thawed out in Spring!"" And the owner's instruction in chat with the site's agent, 2026-12-21, transcribed verbatim: "pick up and resolve issue# 194 in a new branch."; on the date format, transcribed verbatim — "whatever every other entry uses, match it". — https://github.com/AlastairZeved/Earp-Street-Park/issues/194

**The record.** `#panel-week` gains one `.entry` above the 10/17/2026 entry (the sheet lists newest first): an `.entry-date` reading `12/20/2026` and one `<p>` carrying the owner's text verbatim, straight apostrophes included. The issue's "12/20/26" is rendered with a four-digit year, as every other `.entry-date` on the sheet is, per the owner's date-format ruling above. The entry joins the existing entry species — no new class, rule, token, or hex — so `test/tokens.js` needs no assertion rewrite and `docs/UIUX.md` needs no edit; `docs/PRD.md` §3 quotes no entry copy. The byte counts in `AGENTS.md` and `docs/PRD.md` are updated to match. The record space gains this entry — `test/records.js` reads B1..B53.

**Source addendum:** https://github.com/AlastairZeved/Earp-Street-Park/issues/194; chat, 2026-12-21

### B54. The site gains a privacy policy, terms of service and cookie notice, a data-use and consent line on the form, and a keyboard-reachable form in short windows; no cookie banner (issue #196, owner instruction)

**Source:** issue #196 (owner instruction), transcribed verbatim: "Privacy Policy, Terms of Service, Cookie Notice that match what the site actually collects. Tell me if I need a cookie consent banner where my website visitors are.
Every form: say what the data is used for and get consent where it's needed.
Accessibility: alt text on every image, enough color contrast, labels on every form field, and everything usable with a keyboard only." And the owner's instruction in chat with the site's agent, 2026-12-22, transcribed verbatim: "Pick up and resolve issue #196 in a new branch and PR, with the issue linked to the PR. Let me know once complete and I will review. Do not merge." — https://github.com/AlastairZeved/Earp-Street-Park/issues/196

**The record.** The instruction above is the owner's; every choice in this paragraph is agent-derived and subject to the owner's review. `site/legal.html` joins the published files with one sheet per document, and `test/publish.js`'s allowlist gains it. The stories sheet gains one data-use line above the form and a link beside Send; pressing Send is the consent, with no checkbox. No cookie banner ships, because the site sets no cookies and stores nothing in the browser. The accessibility pass found alt text, field labels and text contrast already met on `site/index.html`, so none of those changed. It found one keyboard failure: in short or zoomed desktop windows the form's first fields sat above the window's top edge and could not be reached. `--board-floor` (UIUX §5.4) fixes it by letting the page scroll there, which narrows the one-viewport rule to windows the board fits. `test/tokens.js` gains check [5], holding `legal.html` to `index.html`'s tokens and tiles. `sitemap.xml` is unchanged. The record space gains this entry, and `test/records.js` reads B1..B54.

**Source addendum:** https://github.com/AlastairZeved/Earp-Street-Park/issues/196; chat, 2026-12-22
