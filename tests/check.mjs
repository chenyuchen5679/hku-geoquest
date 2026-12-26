import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const load = file => readFileSync(new URL('../'+file, import.meta.url), 'utf8');
const places = runInNewContext(load('places.js')+'\nPLACES');
const score = runInNewContext(load('rules.js')+'\nscore');
const credits = load('CREDITS.md');
assert(places.length >= 5);
assert.equal(new Set(places.map(p=>p.id)).size, places.length);
for (const p of places) {
  assert.match(p.id, /^[a-z0-9-]+$/);
  assert(p.x >= 0 && p.x <= 850 && p.y >= 0 && p.y <= 500);
  assert(p.name && p.en && p.tip && p.hint && p.credit.author);
  assert(credits.includes(p.credit.source) && credits.includes(p.credit.licenseUrl));
  const jpg = readFileSync(new URL('../assets/photos/'+p.id+'.jpg', import.meta.url));
  assert.equal(jpg.readUInt16BE(0),0xffd8);
  assert.equal(jpg.readUInt16BE(jpg.length-2),0xffd9);
}
assert.equal(score(0),1000);
assert.equal(score(25),1000);
assert(score(26)<1000);
for(let i=1;i<=1000;i++) assert(score(i)<=score(i-1) && score(i)>=0);
console.log('Verified '+places.length+' places, photo files, credits, map bounds and scoring.');
