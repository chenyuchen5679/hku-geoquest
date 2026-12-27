import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Script,runInNewContext} from 'node:vm';
const read=name=>readFileSync(new URL('../'+name,import.meta.url),'utf8');
const html=read('index.html');
assert(!html.includes('tour.js')&&!html.includes('data-hosted'));
assert(!html.includes('港大图寻'));
const sources=[...html.matchAll(/<script defer src="(\w+\.js)/g)].map(m=>read(m[1]));
new Script(sources.join('\n'));
const entries=runInNewContext(read('places.js')+read('language.js').split('bindLabels(document.body)')[0]+
  ';lang="en";[...PLACES,...ALBUMS,...FOOD].map(p=>[nameOf(p),hintOf(p),tipOf(p),...(p.menu?[dishOf(p),subOf(p)]:[])])');
for(const words of entries)for(const word of words)assert(word&&!/[\u4e00-\u9fff]/.test(word),word);
const food=runInNewContext(read('places.js')+';FOOD');
for(const p of food)assert(!p.dish.includes(' · '));
console.log('Verified all '+entries.length+' English entries, short food labels, static isolation and script compatibility.');
