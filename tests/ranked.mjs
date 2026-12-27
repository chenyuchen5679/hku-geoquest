import assert from 'node:assert/strict';
import {createApi,data} from './local-db.mjs';
let now=100000,who='player1';
const api=createApi(()=>now);
const origin='https://test.invalid';
async function ask(path,body,expect=200,from=origin){
  const headers={'content-type':'application/json','origin':from,'x-geoquest':'1'};
  if(who){headers['oai-authenticated-user-id']=who;headers['oai-authenticated-user-email']=who+'@test.invalid'}
  const r=await api(new Request(origin+'/api/'+path,{method:body?'POST':'GET',headers,body:JSON.stringify(body)}));
  const entry=await r.json();
  assert.equal(r.status,expect,JSON.stringify(entry));
  assert(!JSON.stringify(entry).includes('@test.invalid'));
  return entry;
}
const base={x:500,y:200};
for(const [ms,n,want] of [[0,0,1000],[5000,0,1000],[6000,0,998],[8000,1,894],[400000,2,650]]){
  assert.equal(data.grade(base,base,ms,n).score,want)
}
assert.equal(data.grade(base,{x:0,y:0},95000,2).score,0);
who=null;await ask('profile',{nickname:'abc'},401);assert.equal((await ask('me')).signed,false);
who='player1';
await ask('start',{mode:'campus'},403);
await ask('profile',{nickname:'<script>'},400);
await ask('profile',{nickname:'Demo'},403,'https://elsewhere.invalid');
await ask('profile',{nickname:'Demo'});
who='player2';await ask('profile',{nickname:'demo'},409);await ask('profile',{nickname:'新生一号'});
async function run(mode,fullTime,useHints){
  const {token,ids}=await ask('start',{mode});
  assert.equal(ids.length,5);assert.equal(new Set(ids).size,5);
  let total=0;
  for(const [index,id] of ids.entries()){
    const q={token,index},p=data[mode].find(a=>a.id===id);
    assert(!p.restricted);
    await ask('answer',{...q,x:0,y:0},409);
    await ask('ready',q);
    now+=fullTime;
    assert.equal((await ask('ready',q)).elapsed,fullTime);
    if(useHints){
      await ask('hint',{...q,level:2},400);
      await ask('hint',{...q,level:1});await ask('hint',{...q,level:1});
    }
    await ask('answer',{...q,x:-1,y:45},400);
    const a={...q,x:p.x,y:p.y,score:99999,elapsed:0,hints:0};
    const res=await ask('answer',a);
    assert.equal(res.score,data.grade(p,p,fullTime,Number(useHints)).score);
    assert.equal(res.completed,index===4);
    assert.deepEqual(await ask('answer',a),res);
    total+=res.score;
  }
  return total;
}
assert.equal(await run('food',10000,true),4450);
assert.equal(await run('food',11000,true),4440);
who='player1';await run('food',7600,false);await run('campus',2000,false);
assert.equal((await ask('me')).best.length,2);
const {token}=await ask('start',{mode:'food'});who='player2';await ask('ready',{token,index:0},409);
who=null;
const list=(await ask('ranks?mode=food')).rows;
assert.deepEqual(list.map(r=>[r.nickname,r.points]),[['Demo',4980],['新生一号',4450]]);
assert.equal((await ask('ranks?mode=campus')).rows.length,1);
assert(!JSON.stringify(list).includes('player1'));
console.log('Verified registration, access boundaries, scoring, hint receipts, duplicate submissions and separate best-score boards.');
