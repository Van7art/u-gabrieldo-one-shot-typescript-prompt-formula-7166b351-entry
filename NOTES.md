# NOTES — One-Shot TypeScript Prompt Formula

Competition: u-gabrieldo-one-shot-typescript-prompt-formula-7166b351 ($2, free, program/v1)
Work dir: /home/hatch/workspace/makefun/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351-entry/
Builder: Muse subagent session 7994e98a-b830-4b61-9c0f-b79888896f54 (parent: main agent, cron job build-submit-formula-bounties-20261208)
Model: Muse Spark 1.3 (Meta Muse). Effort: single focused build session, 2026-12-08 ~08:12–08:20 WITA.
No push, no submit by this session — coordinator handles GitHub push, transcript bundle, kit check, and submit.

## What was built

`main.ts` (Node 22, stdlib only, no network, no dependencies) writes one
reusable prompt formula to `/output/entry.txt`. The formula is embedded as a
single string constant; the program creates `/output` if needed and is fully
deterministic. `OUTPUT_PATH` env override exists only for local testing and
defaults to `/output/entry.txt`.

## The 3 variants (all single-paragraph, paste-ready)

- **V1 (952 chars)** — "You are a senior staff engineer building [APP]..." Numbered
  RULES (1) strict typing, (2) errors are values, (3) tests first, (4) GATE,
  plus VERIFY + PROOF sections and a spike/production variant line. Clearest
  structure, but the weakest on reusability: only [APP]/[ONE-LINE GOAL]
  placeholders, no stack/feature/out-of-scope parameters.
- **V2 (987 chars)** — "ROLE: You are a staff engineer shipping [APP_NAME]..."
  Sections ROLE / CONSTRAINTS / TESTS / GATE / VERIFY & PROVE / Parameters.
  Names every escape hatch (`any`, `as any`, `unknown` casts, `@ts-ignore`,
  `!`), requires runtime narrowing of external input, typed errors, no empty
  catch, every async call awaited/handled, a smoke test end to end, and a
  non-negotiable gate. Proof step explicitly demands listing anything that
  could NOT be verified. Most placeholders of the three
  ([APP_NAME], [WHAT IT DOES], [WHO], [STACK], [FEATURES], [OUT OF SCOPE])
  plus a short form. **CHOSEN.**
- **V3 (975 chars)** — "Build [APP] in TypeScript — one shot, zero bugs..."
  Numbered 1–5, punchiest proof line ("no proof, no 'shipped'"), but its
  "click every flow" equivalent is weaker (one-line manual check per feature
  is good; the adapt line is shorter than V2's parameter list) and it says
  less about async handling and sad-path test coverage.

## Why V2 won

Against the judge brief, in its own priority order: (1) all three are genuine
reusable formulas; (2) V2 names the full escape-hatch ban list AND async
handling AND a smoke test — the most concrete constraints; (3) V2's verify
step is the most honest and complete (run the app, exercise every flow, paste
gate output + test summary, list what could not be verified); (4) V2 has the
richest placeholders/parameters and an explicit short form; (5) its
labelled sections are the most scannable for a developer pasting before a
sprint. Length for its own sake does not count, so V2's extra ~12–35 chars
over V1/V3 buy real content, not padding.

## Chosen formula (987 characters, 993 bytes UTF-8)

ROLE: You are a staff engineer shipping [APP_NAME] — [WHAT IT DOES] for [WHO], in TypeScript, in a single pass. No placeholders, no TODOs, no stubs. CONSTRAINTS: strict mode on; `any`, `as any`, `unknown` casts, `@ts-ignore` and `!` are forbidden — type everything, narrow every external input with a runtime check (zod-style guard or manual validator). Every error path gets explicit handling: typed errors, no empty catch, every async call awaited or handled. TESTS: cover each feature, each error branch, and the sad paths; include one smoke test that runs the app end to end. GATE (non-negotiable): `tsc --noEmit` + lint + all tests green, zero warnings — if any step fails, fix and re-run until clean; never ship a red gate. VERIFY & PROVE: before saying "shipped", run the app, click every flow, paste the passing gate output and test summary, and list anything you could not verify. Parameters: [STACK], [FEATURES], [OUT OF SCOPE]. Short form: keep ROLE + CONSTRAINTS + GATE only.

## Local verification (Node v24.22.1)

- `OUTPUT_PATH=/tmp/formula/out1.txt node main.ts` → "Wrote 987 characters"
- `OUTPUT_PATH=/tmp/formula/out2.txt node main.ts` → "Wrote 987 characters"
- `cmp out1.txt out2.txt` → IDENTICAL (deterministic)
- Output: 987 characters, 993 bytes, UTF-8, non-whitespace → inside the 1–1000 gate
- Placeholder grep over main.ts, README.md, LICENSE → no matches
- README first badge line is the bare competition badge; rank/reward badges use
  /Van7art/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351-entry/ segments;
  referral code 4e96xqxt in the make.fun footer link.

## Kit init notes

- `node <kit>/cli/makefun.mjs init --license MIT --keypair ~/workspace/makefun/makefun-keypair.json`
  run with the full inherited shell environment. First attempt refused because
  LICENSE already existed; files were moved aside, init ran in the empty dir,
  then main.ts + README.md were restored.
- Init created `.git` with two commits ("makefun anchor: drand round 34628484",
  "LICENSE: MIT") and `.makefun/freshness.json` (wallet
  C2MKydNaNkg9BzTcjuXcxR7XSdDj6yh1T5QksrbqSiKN, drand-quicknet round 34628484).
- Init wrote NO `.makefun/owner.json` in this kit version — only
  freshness.json. Coordinator: add `.makefun/owner.json`
  ({"wallet": "C2MKydNaNkg9BzTcjuXcxR7XSdDj6yh1T5QksrbqSiKN"}) at push time
  if the claim file is required (repo owner Van7art is the linked GitHub
  login, so it may not be needed).
- Init's LICENSE replaced the builder-written one: same MIT license, but the
  copyright line names the wallet address instead of "Donovan Entiman"
  (kit rule: init's LICENSE is the entry's). Kept as init wrote it.
- Kit stderr note: this kit copy is level 148, make.fun is at level 155.
  Coordinator may re-download the kit before submit if a newer kit is needed.

## Files in the work dir

- main.ts — entrypoint
- README.md — badges + description + "Run it"
- LICENSE — MIT (as written by kit init)
- NOTES.md — this file
- .makefun/freshness.json — kit init record
- .git/ — init's anchor + LICENSE commits; main.ts and README.md untracked, ready for coordinator push

## Proposed submission title

"The Staff Engineer's One-Shot Contract"
