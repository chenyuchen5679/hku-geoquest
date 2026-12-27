import assert from 'node:assert/strict';
import {benchmarks} from '../server/benchmarks.mjs';
import {createApi,data} from './local-db.mjs';
import {writeFileSync} from 'node:fs';
const trials=benchmarks(data.campus,data.food,data.grade);
let now=0,who='';
const api=createApi(()=>now,{chooseFive:all=>trials[0][all[0].menu?'food':'campus'].questions.map(q=>q.id)});
const origin='https://trial.invalid';
async function request(path,body,handler=api){
  const res=await handler(new Request(origin+'/api/'+path,{
    headers:{'oai-authenticated-user-id':who,'oai-authenticated-user-email':who+'@example.invalid','x-geoquest':'1','content-type':'application/json',origin},
    method:body?'POST':'GET',body:body?JSON.stringify(body):undefined
  }));
  const json=await res.json();assert.equal(res.status,200,JSON.stringify(json));return json;
}
const alternate=(q,r)=>Math.max(0,Math.round(1000*Math.exp(-Math.max(0,q.distance-r)/130))-q.timeCost-q.hintCost);
const csv=[['测试角色','模式','题号','目标编号','误差_m','用时_s','提示数','时间扣分','提示扣分','现行25米','模拟15米','模拟12米']];
for(const trial of trials){
  who=trial.name;
  await request('profile',{nickname:who});
  for(const mode of ['campus','food']){
    const {ids,token}=await request('start',{mode});
    const {questions,points,elapsed}=trial[mode];
    let actual=0;
    for(const [index,q] of questions.entries()){
      assert.equal(ids[index],q.id);
      const ref={index,token};
      await request('ready',ref);
      for(let level=1;level<=q.hints;level++)await request('hint',{...ref,level});
      now+=q.elapsed;
      const answer=await request('answer',{...ref,...q.pick});
      assert.equal(answer.score,q.score);actual+=answer.score;
      csv.push([who,mode,index+1,q.id,q.distance,q.elapsed/1000,q.hints,q.timeCost,q.hintCost,answer.score,alternate(q,15),alternate(q,12)]);
    }
    assert.equal(actual,points);
    const best=(await request('me')).best.find(r=>r.mode===mode);
    assert.equal(best.points,points);assert.equal(best.elapsed,elapsed);
    console.log(who,mode,elapsed/1000,...[25,15,12].map(r=>questions.reduce((n,q)=>n+alternate(q,r),0)));
  }
}
for(const mode of ['campus','food']){
  const {rows}=await request('ranks?mode='+mode);
  assert.equal(rows.length,8);assert(rows.every((row,i)=>!i||rows[i-1].points>=row.points));
}
for(const s of [data.campus,data.food.filter(p=>!p.restricted)]){
  const list=[...new Map(s.map(p=>[p.x+','+p.y,p])).values()];
  console.log(list.length,'sites, adjacent full-credit pairs at 25,15,12m:',[25,15,12].map(r=>list.reduce((sum,p,i)=>sum+list.slice(i+1).filter(b=>Math.round(Math.hypot(p.x-b.x,p.y-b.y))<=r).length,0)));
}
if(process.argv[2])writeFileSync(process.argv[2],'\ufeff'+csv.map(row=>row.join(',')).join('\r\n')+'\r\n');
const hosted=createApi(()=>now,{trials});
await request('profile',{nickname:'Mika'},hosted);
for(let i=0;i<2;i++)await request('benchmarks',{score:12345,mode:'food'},hosted);
for(const mode of ['campus','food']){
  const {rows,installed}=await request('ranks?mode='+mode+'&trials=show',null,hosted);
  assert(installed);assert.equal(rows.length,8);
  for(const row of rows){
    assert.equal(row.points,trials.find(t=>t.name===row.nickname)[mode].points);
    assert(row.sample&&!row.mine&&row.trace.length===5);
  }
  assert.equal((await request('ranks?mode='+mode,null,hosted)).rows.length,0);
}
assert.equal((await request('me',null,hosted)).best.length,0);
console.log('8 profiles, 16 results, 80 answers. Repeated import, hiding samples and same-name human isolation passed.');
