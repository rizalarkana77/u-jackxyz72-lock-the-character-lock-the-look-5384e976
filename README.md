# Lock the Character, Lock the Look

[![make.fun](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![rank](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/rizalarkana77/u-jackxyz72-lock-the-character-lock-the-look-5384e976/rank.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![reward](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/rizalarkana77/u-jackxyz72-lock-the-character-lock-the-look-5384e976/reward.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976)

A [make.fun](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976)
entry: a small program that writes one reusable AI video formula
(1,000 characters max) to `/output/entry.txt`. The formula — **MINA-LOCK** —
keeps an original animated character, Mina (9, teal bob with a star clip,
mustard raincoat, coral scarf, round face, dot nose, gap tooth, 3-head
chibi proportions), recognizable in every shot of a short animated story,
with one steady voice, clean sound, and a polished finish.

## How the formula maps to the judging criteria

- **Character consistency** — Step 1 builds a character bible: a reference
  sheet (front/side/back, 6 faces, 4 poses, hands, palette hex codes,
  outfit shots) cropped into face and body references, plus a verbatim
  identity string pasted into every prompt. Step 3 locks continuity: same
  seed and reference/LoRA/adapter strength (0.7–0.9) on all shots, fixed
  wardrobe, props and background, keyframes fed to image-to-video, each
  shot's last frame becoming the next shot's first, and only one variable
  changed per retry.
- **Sound and lip-sync** — Step 4 fixes one cloned voice (bright, slight
  lisp) on the same microphone, scripts dialogue at 2.5 words per second
  with marked pauses, records dialogue first and lip-syncs to its
  waveform, then layers ambience at −24 dB, ducked music at −18 dB, and
  SFX cued on the action.
- **Visual quality** — Step 5 orders take selection (face > hands >
  motion), deflicker, inpainting morphs, frame interpolation to 24 fps,
  2× upscale last, and a
  concrete export: 1080×1920 H.264 at −14 LUFS.
- **Reusability and clarity** — Step 2 is a fill-in shot template
  (`[identity] + [action/pose/expression] + [set/props] +
  [lens/angle/move, 3–5s] + [light]`) with an explicit negative prompt,
  and the closing `FIX` line is a troubleshooting checklist: drift →
  raise reference strength, lower motion; identity swap → outfit close-up
  plus negative; flicker → same seed, fewer cuts; sync drift → shorten
  and re-time. Swap Mina's identity anchors for any original character
  and the same five steps run end to end.

## Run it

Node.js (stdlib only, no dependencies):

```sh
node --experimental-strip-types main.ts
# or, with a custom output directory:
MAKEFUN_OUTPUT_DIR=/tmp/out node --experimental-strip-types main.ts
cat /tmp/out/entry.txt
```

`main.ts` validates that the formula is 1–1000 characters and contains
every required point (bible, shot template, negative prompt, seed/LoRA
lock, sound, finish, fixes), then writes it as UTF-8 to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`) with a
trailing newline. Output is deterministic: repeated runs are
byte-identical.

## License

MIT — see [LICENSE](LICENSE).
