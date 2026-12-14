// Lock the Character, Lock the Look — make.fun entry program.
// Writes one reusable AI video formula (1–1000 UTF-8 characters)
// to <MAKEFUN_OUTPUT_DIR or /output>/entry.txt. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA = `MINA-LOCK:Mina,9—teal bob+star clip,mustard raincoat,coral scarf,round face,dot nose,gap tooth,3-head chibi.
1 BIBLE:sheet(front/side/back,6 faces,4 poses,hands,palette hex,outfit shots);crop face+body refs.Paste verbatim:"Mina,same bob/clip/raincoat/scarf,flat 2D,thick ink,soft gouache."
2 SHOT:[identity]+[action/pose/expression]+[set/props]+[lens/angle/move,3-5s]+[light].Negative:different girl,hair/outfit/colour change,extra fingers,morphing,text,3D,photoreal.
3 LOCK:same seed+ref/LoRA/adapter0.7-0.9 all;fixed wardrobe/props/background;keyframes→image-to-video;last frame=next first;1 variable/retry.
4 SOUND:1 cloned voice(bright,slight lisp),same mic;script2.5words/sec,mark pauses;dialogue first,lip-sync to waveform;ambience-24dB,music-18dB ducked,SFX on action.
5 FINISH:pick face>hands>motion;deflicker,inpaint morphs,interpolate→24fps,upscale2x last;1080x1920 H264,-14LUFS.
FIX:drift→↑ref,↓motion;swap→outfit close-up+negative;flicker→same seed,fewer cuts;sync→shorten,re-time.`;

const REQUIRED = [
  "MINA-LOCK",
  "BIBLE",
  "SHOT",
  "Negative",
  "LOCK",
  "seed",
  "LoRA",
  "SOUND",
  "lip-sync",
  "ambience",
  "FINISH",
  "deflicker",
  "interpolate",
  "upscale",
  "FIX",
];

function main(): void {
  const chars = [...FORMULA].length;
  if (chars < 1 || chars > 1000) {
    throw new Error(`formula must be 1-1000 characters, got ${chars}`);
  }
  if (FORMULA.trim().length === 0) {
    throw new Error("formula must not be only whitespace");
  }
  for (const key of REQUIRED) {
    if (!FORMULA.includes(key)) {
      throw new Error(`formula is missing required point: ${key}`);
    }
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const text = chars + 1 <= 1000 ? FORMULA + "\n" : FORMULA;
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

main();
