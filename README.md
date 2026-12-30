# Color for Men

> "I want to wear this. What goes with it?"

Pick one piece you own, and the app suggests up to five complete outfits around it, each with a verdict and a reason. Swap any piece to see how the verdict changes. It's designed for a phone and runs entirely in the browser.

## Run it

You need Node 22.18 or newer.

```sh
npm ci
npm run dev
```

To open it on a phone on the same Wi-Fi, run `npm run dev -- --host` and use the "Network" address it prints.

| Command | What it does |
|---|---|
| `npm test` | Checks the engine against the agreed verdicts |
| `npm run lint` | Lints the project |
| `npm run build` | Type-checks and builds to `dist/` |
| `node engine/printSuggestions.ts` | Prints outfits for ten common starting pieces |

## How it's organised

- **`docs/`**: what the app should do.
  - [BRIEF.md](docs/BRIEF.md): the plan and the order the rules run in.
  - [outfit-verdicts.md](docs/outfit-verdicts.md): the agreed verdicts. This is the rulebook, and the tests read it directly.
  - [suggestions-to-judge.md](docs/suggestions-to-judge.md): the 50 suggestions agreed on 2026-12-30.
- **`engine/`**: the outfit logic, with no dependencies and no knowledge of the screen.
  - `colors.ts`: the named colours.
  - `judge.ts`: the rules that give an outfit its verdict.
  - `reasons.ts`: what to say about outfits that work.
  - `suggest.ts`: builds outfits from everyday colours, and lists swaps.
- **`src/`**: the React screen.

## Changing its taste

1. Edit [outfit-verdicts.md](docs/outfit-verdicts.md): put a new verdict in the "Yours" column, or add a row with the next number.
2. Run `npm test`. It lists rows the engine gets wrong, and fails if more than one in ten are off or if Works and Avoid are swapped.
3. Adjust the rules in `engine/judge.ts` until it agrees.

`REQUIREMENTS.md` describes the first version from March 2026 and is kept only for reference.
