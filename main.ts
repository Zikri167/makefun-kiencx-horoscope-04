import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One horoscope line is the whole entry. Libra, ruled by Venus, cannot
// send a harsh word unsoftened — so "this breaks prod" becomes a gentle
// "maybe consider," and the maybe ships exactly as written.
const horoscope =
  'Libra: Venus weighs every word; you will soften "this breaks prod" to "maybe consider," and the maybe will ship exactly as written.';

// The gate accepts UTF-8 text of 1 to 159 characters on a single line.
// Refuse anything outside that window rather than ship an invalid file:
// a rejected run scores nothing, while a loud local failure is fixable.
const codePoints = [...horoscope].length;
const breaksLine = /[\r\n]/.test(horoscope);
if (codePoints < 1 || codePoints > 159 || horoscope.trim() === "" || breaksLine) {
  throw new Error(`horoscope length ${codePoints} is outside the gate`);
}

const destination = "/output/entry.txt";
mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, horoscope, "utf8");
