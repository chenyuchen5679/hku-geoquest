// Adapter for tests only. Uses the same SQL and transaction boundaries as the Worker.
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {gameApi} from '../server/api.mjs';
const source=name=>readFileSync(new URL('../'+name,import.meta.url),'utf8');
export const data=runInNewContext(source('places.js')+'\n'+source('rules.js')+'\n({campus:PLACES,food:FOOD,grade,chooseFive})');
export function createApi(clock,settings={}){
  const store=new DatabaseSync(':memory:');
  store.exec(source('drizzle/0000_game.sql'));
  const db={
    prepare(query){return {bind(...args){
      const s=store.prepare(query);
      return {first:()=>s.get(...args),all:()=>({results:s.all(...args)}),run:async()=>({meta:s.run(...args)})};
    }}},
    async batch(stmts){
      store.exec('BEGIN');
      try{const values=[];for(const s of stmts)values.push(await s.run());store.exec('COMMIT');return values}
      catch(e){store.exec('ROLLBACK');throw e}
    }
  };
  const api=gameApi({...data,clock,...settings});
  return req=>api(req,db);
}
