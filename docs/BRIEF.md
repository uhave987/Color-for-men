# Color for Men: restart brief

_Draft, 2026-12-30. Once agreed, this replaces `REQUIREMENTS.md`._

## The question it answers

> "I want to wear this. What goes with it?"

You pick one piece you own. The app shows a few complete outfits built around it, and says why each one works.

## Who it's for

A man getting dressed, phone in hand, who wants a good answer in under a minute. He doesn't need to know colour theory.

It's for other people too, but it has one point of view: the owner's taste, as set down in [outfit-verdicts.md](outfit-verdicts.md). When a general rule and a verdict disagree, the verdict wins.

## Version 1

One phone-sized screen:

1. **Pick a piece:** type and colour, such as "navy jacket".
2. **Set the occasion and season:** casual, smart-casual or formal. Season defaults to today's date.
3. **See three to five outfits**, each with a one-line reason.
4. **Swap any piece.** Every alternative shows a verdict and a reason.

Verdicts are **Works**, **Fine**, **Careful** and **Avoid**. They are advice: nothing is ever blocked.

## How it decides

Rules run in this order, and earlier rules matter more:

1. **Occasion and season:** does each piece belong here at all?
2. **Neutrals first:** navy, grey, white, brown, khaki and denim combine easily. Black is stricter.
3. **Light and dark:** neighbouring pieces should clearly differ or clearly match. Near-misses look like mistakes.
4. **One bold colour** at most.
5. **Hue:** used only to choose between options that pass the rules above.

Greys, black and white never count as having a hue.

## Kept from the first attempt

The core question, the four-level advice with reasons, the named colours, and an engine that is separate from the screen.

## Not in version 1

Mannequin and garment drawings, texture and finish pickers, split view, accounts, saved wardrobe, photos, shopping, AI scoring.

## How we'll know it works

The agreed list in [outfit-verdicts.md](outfit-verdicts.md) is the test:

- The engine matches at least 9 in 10 verdicts, and never says Works where the list says Avoid, or the reverse.
- Ten verdicts are held back while building, to check that the rules generalise.
- Every suggested outfit for the ten most common starting pieces is one you would wear.

## Still open

| Question | Assumed for now |
|---|---|
| Phone first? | Yes, as a web page |
| Do ties and other accents belong in version 1? | Ties only, for formal outfits |
