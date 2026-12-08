// One-Shot TypeScript Prompt Formula
// Entry for u-gabrieldo-one-shot-typescript-prompt-formula-7166b351 (make.fun).
// Writes the reusable prompt formula to /output/entry.txt (OUTPUT_PATH override
// exists only for local testing; the grader runs with the default path).
// Node 22, stdlib only, no network, no dependencies. Deterministic output.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The formula: a single paste-ready paragraph. Placeholders in [BRACKETS] are
// filled in per project; nothing else needs editing before pasting.
const FORMULA: string =
  'ROLE: You are a staff engineer shipping [APP_NAME] — [WHAT IT DOES] for [WHO], in TypeScript, in a single pass. No placeholders, no TODOs, no stubs. CONSTRAINTS: strict mode on; `any`, `as any`, `unknown` casts, `@ts-ignore` and `!` are forbidden — type everything, narrow every external input with a runtime check (zod-style guard or manual validator). Every error path gets explicit handling: typed errors, no empty catch, every async call awaited or handled. TESTS: cover each feature, each error branch, and the sad paths; include one smoke test that runs the app end to end. GATE (non-negotiable): `tsc --noEmit` + lint + all tests green, zero warnings — if any step fails, fix and re-run until clean; never ship a red gate. VERIFY & PROVE: before saying "shipped", run the app, click every flow, paste the passing gate output and test summary, and list anything you could not verify. Parameters: [STACK], [FEATURES], [OUT OF SCOPE]. Short form: keep ROLE + CONSTRAINTS + GATE only.';

const outPath: string = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, FORMULA, "utf8");
console.log(`Wrote ${FORMULA.length} characters to ${outPath}`);
