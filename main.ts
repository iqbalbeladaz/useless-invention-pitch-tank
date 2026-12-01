// useless-invention-pitch-tank: writes one useless-invention pitch to
// /output/entry.txt — the Umbrella 2.0, an umbrella that opens only
// indoors, folds itself the moment it rains, and sues the forecast.
// Node 22, standard library only, no network, deterministic.
//
// Why this pitch: the umbrella's one job is keeping rain off you, and
// this one fails it in three escalating ways — it opens only indoors,
// collapses in rain, then blames the weather in court — so the sales
// logic holds together just long enough to become ridiculous. It opens
// addressing the investors directly, names its made-up object, and
// closes on its strongest beat ("boundaries and a legal team"): a
// straight-faced pitch for a product that does its job worse than
// nothing, funny on the first read and repeatable afterwards.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT = "/output/entry.txt";

const TEXT =
  "Investors, meet the Umbrella 2.0: it opens only indoors, folds itself " +
  "the moment it rains, and sues the forecast — finally, an umbrella " +
  "with boundaries and a legal team.";

// Gate guard: the sealed scorer only judges UTF-8 text of 1 to 200
// characters, so refuse to write anything outside that window rather
// than submit an invalid entry.
if (TEXT.length < 1 || TEXT.length > 200) {
  throw new Error(`entry is ${TEXT.length} characters, outside the 1-200 gate`);
}
if (TEXT.trim() !== TEXT || /\n/.test(TEXT)) {
  throw new Error("entry must be one clean line with no surrounding whitespace");
}

// The pitch must name its invented object: a pitch that loses the name
// loses the joke, so refuse to ship a line that drifted away from it.
if (!TEXT.includes("Umbrella 2.0")) {
  throw new Error("entry must name the invented object (Umbrella 2.0)");
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, TEXT, "utf8");
