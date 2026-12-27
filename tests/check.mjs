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

const food = runInNewContext(load('places.js')+'\nFOOD');
assert.equal(food.length,21);
assert.equal(new Set(food.map(p=>p.menu)).size,20);
assert.equal(new Set([...places,...food].map(p=>p.id)).size,places.length+food.length);
assert.equal(new Set([...places,...food].map(p=>p.credit.source)).size,places.length+food.length);
assert.equal(food.filter(p=>p.real).length,2);
assert.equal(food.filter(p=>!p.restricted).length,18);
for(const p of food){
  assert.equal(p.group==='限定',p.restricted);
  assert(p.name&&p.site&&p.dish&&p.tip&&p.hint);
  assert.match(p.menu,/^https:\/\/catering\.hku\.hk\/en\/eateries\//);
  assert(p.x>=0&&p.x<=850&&p.y>=0&&p.y<=500);
  assert(credits.includes(p.credit.source)&&credits.includes(p.credit.licenseUrl));
  const jpg=readFileSync(new URL('../assets/photos/'+p.id+'.jpg',import.meta.url));
  assert.equal(jpg.readUInt16BE(0),0xffd8);
  assert.equal(jpg.readUInt16BE(jpg.length-2),0xffd9);
  for(const b of food.filter(q=>q.site===p.site)){
    assert.equal(b.x,p.x);assert.equal(b.y,p.y);
  }
}
const {buildings,walkway}=runInNewContext(load('assets/world.js')+'\n({buildings:FOOTPRINTS,walkway:CORRIDOR})');
assert.equal(JSON.stringify(walkway),JSON.stringify(route));
assert(buildings.length>=40);
for(const [id,h,g] of buildings){
  assert(h>0 && g.length>=3);
  for(const pt of g)assert(pt.every(Number.isFinite));
}
const point=id=>places.find(p=>p.id===id);
assert(point('cheng').x<point('jockey').x && point('jockey').x<point('chow').x);
assert(point('west-gate').x<point('main').x && point('main').x<point('museum').x);
assert(point('library').y<point('old-library').y && point('old-library').y<point('hui').y);
assert(point('run-run').x<point('rayson').x && point('rayson').x<point('runme').x);
assert(point('physics').y<point('chemistry').y);
assert(point('eliot').y<point('may').y);
assert(places.length>=44);
console.log('Verified food photos and sources, venue groups, campus orientation and synchronized 3D geometry.');
const albums=runInNewContext(load('places.js')+'\nALBUMS');
assert.equal(albums.length,4);
for(const p of albums){
  assert(p.album.startsWith('https://www.estates.hku.hk/newmap/'));
  assert(p.name&&p.en&&p.hint&&p.tip&&p.x>0&&p.x<=850&&p.y>0&&p.y<=500);
}
