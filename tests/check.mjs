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

// Keep the street tied to the surveyed bend beside A2, not a diagonal shortcut.
const map = load('assets/campus.svg');
const street = map.match(/<g id="university-street">([\s\S]*?)<\/g>/)?.[1];
assert(street);
const route = street.match(/ d="M([^"]+)"/)[1].split(' ').map(p=>p.split(',').map(Number));
assert(route.length > 10);
const near = ({x,y},radius) => route.some(([u,v])=> Math.hypot(x-u,y-v)<radius);
assert(near(places.find(p=>p.id==='a2'), 16));
assert(near({x:299,y:250}, 3));
assert(near({x:413,y:294}, 3));
assert(near({x:484,y:278}, 3));
assert(map.includes('id="campus"') && map.includes('id="footbridges"'));
assert.equal((street.match(/<circle /g) || []).length,3);
console.log('Verified the University Street alignment, bridge layer and three connection markers.');
