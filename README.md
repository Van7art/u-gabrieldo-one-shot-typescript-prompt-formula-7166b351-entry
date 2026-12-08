[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![Rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/Van7art/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351-entry/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![Reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/Van7art/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351-entry/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

# One-Shot TypeScript Prompt Formula

A reusable prompt formula a developer pastes to an AI coding agent to ship a clean, zero-bug TypeScript app in a single pass. `main.ts` writes the formula to `/output/entry.txt` (987 characters).

The formula sets the agent's role (staff engineer shipping `[APP_NAME]`), then lays down non-negotiable engineering constraints: strict mode with no escape hatches (`any`, `as any`, `unknown` casts, `@ts-ignore`, `!`), explicit handling of every error path, tests for every feature and error branch plus an end-to-end smoke test, and a clean build + lint + test gate that must pass with zero warnings before anything ships. It closes with a verification loop: the agent must run the app, exercise every flow, and paste the passing gate output and test summary — plus list anything it could not verify — before saying "shipped".

It stays adaptable across projects through placeholders (`[APP_NAME]`, `[WHAT IT DOES]`, `[WHO]`, `[STACK]`, `[FEATURES]`, `[OUT OF SCOPE]`) and a short form (ROLE + CONSTRAINTS + GATE only) for quick jobs.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Node 22+, no dependencies, no network. Output is deterministic: every run writes the same 987 characters.

## make.fun

Built for the [One-Shot TypeScript Prompt Formula](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351&referral_code=4e96xqxt) bounty on make.fun.
