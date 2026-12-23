// SPDX-License-Identifier: MIT
// Fastest Phone Normalizer: one pass over the input bytes into an output buffer.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

// The 46 calling codes: [code, trunk prefix 0?, ...national number lengths].
const ROWS = [
  [1, 0, 10], [20, 1, 8, 9, 10], [27, 1, 9], [30, 0, 10], [31, 1, 9],
  [32, 1, 8, 9], [33, 1, 9], [34, 0, 9], [39, 0, 6, 7, 8, 9, 10, 11],
  [40, 1, 9], [41, 1, 9], [44, 1, 9, 10], [45, 0, 8], [46, 1, 7, 8, 9],
  [47, 0, 8], [48, 0, 9], [49, 1, 6, 7, 8, 9, 10, 11], [51, 1, 8, 9],
  [52, 0, 10], [55, 1, 10, 11], [56, 0, 9], [60, 1, 8, 9, 10], [61, 1, 9],
  [64, 1, 8, 9, 10], [65, 0, 8], [66, 1, 8, 9], [81, 1, 9, 10],
  [82, 1, 8, 9, 10], [84, 1, 9, 10], [86, 1, 10, 11], [90, 1, 10],
  [91, 1, 10], [92, 1, 9, 10], [94, 1, 9], [212, 1, 9], [234, 1, 8, 10],
  [254, 1, 9], [351, 0, 9], [353, 1, 7, 8, 9], [380, 1, 9], [420, 0, 9],
  [852, 0, 8], [886, 1, 8, 9], [966, 1, 9], [971, 1, 8, 9], [972, 1, 8, 9],
];

// Per code: bits 0..15 = allowed lengths, TRUNK = drop one 0,
// ZERO = national number may begin with 0 (Italy), NANP = must begin 2..9.
const TRUNK = 1 << 16, ZERO = 1 << 17, NANP = 1 << 18;
const T1 = new Int32Array(10), T2 = new Int32Array(100), T3 = new Int32Array(1000);
for (const [code, trunk, ...lens] of ROWS) {
  let v = trunk ? TRUNK : 0;
  for (const l of lens) v |= 1 << l;
  if (code === 39) v |= ZERO;
  if (code === 1) v |= NANP;
  (code < 10 ? T1 : code < 100 ? T2 : T3)[code] = v;
}

const D = new Uint8Array(64); // the line's digits, as values 0..9
const INV = [73, 78, 86, 65, 76, 73, 68, 10]; // "INVALID\n"

// Step 1: is b[i..e) an extension tail? marker, blanks, 1..6 digits, blanks.
function tailOk(b, i, e) {
  const c = b[i] | 32;
  let j = i + 1;
  if (c === 101) { // e: ext, ext. or extension
    if (j + 1 >= e || (b[j] | 32) !== 120 || (b[j + 1] | 32) !== 116) return false;
    j += 2;
    if (j < e && b[j] === 46) j++;
    else if (j + 5 < e && (b[j] | 32) === 101 && (b[j + 1] | 32) === 110 &&
      (b[j + 2] | 32) === 115 && (b[j + 3] | 32) === 105 &&
      (b[j + 4] | 32) === 111 && (b[j + 5] | 32) === 110) j += 6;
  } else if (c !== 120 && c !== 35) return false; // x or #
  while (j < e && (b[j] === 32 || b[j] === 9)) j++;
  const d = j;
  while (j < e && b[j] >= 48 && b[j] <= 57) j++;
  if (j === d || j - d > 6) return false;
  while (j < e && (b[j] === 32 || b[j] === 9)) j++;
  return j === e;
}

// Steps 2 to 7 for the line b[s..e); writes its answer at out[o..], returns the new o.
function line(b, s, e, out, o) {
  let n = 0, plus = false;
  for (let i = s; i < e; i++) {
    const c = b[i];
    if (c >= 48 && c <= 57) D[n++] = c - 48;
    else if (c === 32 || c === 45 || c === 46 || c === 47 || c === 40 || c === 41 || c === 9) continue;
    else if (c === 43) { if (plus || n) return bad(out, o); plus = true; }
    else if (c === 35 || ((c | 32) >= 97 && (c | 32) <= 122)) { if (!tailOk(b, i, e)) return bad(out, o); break; }
    else return bad(out, o);
  }
  if (n === 0) return bad(out, o);
  let p = 0;
  if (!plus) {
    if (D[0] === 0) {
      if (n > 1 && D[1] === 0) p = 2;
      else if (n > 2 && D[1] === 1 && D[2] === 1) p = 3;
      else return bad(out, o);
    } else if (n === 10 && D[0] > 1) {
      out[o++] = 43; out[o++] = 49;
      for (let k = 0; k < 10; k++) out[o++] = D[k] + 48;
      out[o++] = 10;
      return o;
    }
  }
  let v = 0, cl = 0;
  const r = n - p;
  if (r > 0 && (v = T1[D[p]])) cl = 1;
  else if (r > 1 && (v = T2[D[p] * 10 + D[p + 1]])) cl = 2;
  else if (r > 2 && (v = T3[D[p] * 100 + D[p + 1] * 10 + D[p + 2]])) cl = 3;
  else return bad(out, o);
  let q = p + cl;
  if ((v & TRUNK) && q < n && D[q] === 0) q++;
  const len = n - q;
  if (len > 15 || !((v >> len) & 1)) return bad(out, o);
  const f = D[q];
  if ((f === 0 && !(v & ZERO)) || (f === 1 && (v & NANP))) return bad(out, o);
  out[o++] = 43;
  for (let k = p, ce = p + cl; k < ce; k++) out[o++] = D[k] + 48;
  for (let k = q; k < n; k++) out[o++] = D[k] + 48;
  out[o++] = 10;
  return o;
}

function bad(out, o) {
  for (let k = 0; k < 8; k++) out[o++] = INV[k];
  return o;
}

const name = readdirSync('/input')[0];
const b = readFileSync('/input/' + name);
const end = b.length;
const out = Buffer.allocUnsafe((end + 1) * 16);
let o = 0, s = 0;
while (s < end) {
  let lf = b.indexOf(10, s);
  if (lf < 0) lf = end;
  let e = lf;
  if (e > s && b[e - 1] === 13) e--;
  o = line(b, s, e, out, o);
  s = lf + 1;
}
writeFileSync('/output/' + name.replace(/\.in$/, '') + '.out', out.subarray(0, o));
