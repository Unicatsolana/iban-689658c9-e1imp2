import { readdirSync, readFileSync, writeFileSync } from 'fs';
const f = readdirSync('/input')[0];
const b = readFileSync('/input/' + f);
const out = Buffer.allocUnsafe(b.length * 11 + 16);
let o = 0, n = 0, rem = 0, bad = 0, c0 = 88, c1 = 88;
const head = [0, 0, 0, 0];
for (let i = 0; i < b.length; i++) {
  let c = b[i];
  if (c === 10) {
    if (n < 2) { c0 = 88; c1 = 88; }
    let ok = 0;
    if (!bad && n >= 15 && n <= 34) {
      for (let k = 0; k < 4; k++) {
        const h = head[k];
        rem = h >= 65 ? (rem * 100 + h - 55) % 97 : (rem * 10 + h - 48) % 97;
      }
      ok = rem === 1 ? 1 : 0;
    }
    out[o++] = c0; out[o++] = c1; out[o++] = 32;
    if (ok) { out[o++] = 86; out[o++] = 65; out[o++] = 76; out[o++] = 73; out[o++] = 68; }
    else { out[o++] = 73; out[o++] = 78; out[o++] = 86; out[o++] = 65; out[o++] = 76; out[o++] = 73; out[o++] = 68; }
    out[o++] = 10;
    n = 0; rem = 0; bad = 0; c0 = 88; c1 = 88;
    continue;
  }
  if (c === 32) continue;
  if (c >= 97 && c <= 122) c -= 32;
  if (n < 4) head[n] = c;
  if (n === 0) { if (c >= 65 && c <= 90) c0 = c; else bad = 1; }
  else if (n === 1) {
    if (c >= 65 && c <= 90 && !bad) c1 = c;
    else { bad = 1; c0 = 88; c1 = 88; }
  } else if (n < 4) { if (c < 48 || c > 57) bad = 1; }
  else if (c >= 48 && c <= 57) rem = (rem * 10 + c - 48) % 97;
  else if (c >= 65 && c <= 90) rem = (rem * 100 + c - 55) % 97;
  else bad = 1;
  n++;
  if (bad || n > 34) {
    while (i + 1 < b.length && b[i + 1] !== 10) i++;
  }
}
writeFileSync('/output/' + f.replace(/\.in$/, '.out'), out.subarray(0, o));
