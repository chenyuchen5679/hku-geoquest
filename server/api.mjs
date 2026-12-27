// Hosted behind the Sites identity gateway. Never accept a player ID or a score from a client.
export function gameApi({campus,food,grade,chooseFive,clock=Date.now,trials=[]}) {
  const byId=new Map([...campus,...food].map(p=>[p.id,p]));
  const validMode=mode=>mode==='food'||mode==='campus';
  const reply=(value,status=200)=>Response.json(value,{status,headers:{
    'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'
  }});
  const fail=(code,status=400)=>reply({error:code},status);
  const conflict=()=>fail('expired',409);
  return async function api(request,db){
    try{
      const url=new URL(request.url),action=url.pathname.slice(5),now=clock();
      const uid=request.headers.get('oai-authenticated-user-id');
      const signed=!!uid&&!!request.headers.get('oai-authenticated-user-email');
      const sql=(q,...args)=>db.prepare(q).bind(...args);
      if(request.method==='GET'&&action==='ranks'){
        const mode=url.searchParams.get('mode');
        if(!validMode(mode))return fail('mode');
        const preview=!!trials.length&&signed;
        const include=preview&&url.searchParams.get('trials')==='show';
        const {results}=await sql(
          "SELECT p.nickname,b.points,b.elapsed,(p.uid=?) AS mine,(p.handle LIKE '@bench/%') AS sample FROM personal_bests b JOIN players p ON b.uid=p.uid WHERE mode=? AND (?=1 OR p.handle NOT LIKE '@bench/%') ORDER BY points DESC,elapsed,sample,achieved,p.handle LIMIT 50",
          signed?uid:'',mode,include?1:0).all();
        for(const row of results)if(row.sample){
          const trial=trials.find(t=>t.name===row.nickname);
          if(trial)row.trace=trial[mode].questions.map(({id,distance,elapsed,hints,score,timeCost,hintCost})=>({id,distance,elapsed,hints,score,timeCost,hintCost}));
        }
        const installed=preview&&!!await sql('SELECT 1 FROM players WHERE handle=?','@bench/'+trials[0].name).first();
        return reply({rows:results,preview,installed});
      }
      if(request.method==='GET'&&action==='me'){
        if(!signed)return reply({signed:false});
        const player=await sql('SELECT nickname FROM players WHERE uid=?',uid).first();
        const best=player?(await sql('SELECT mode,points,elapsed FROM personal_bests WHERE uid=?',uid).all()).results:[];
        return reply({signed:true,nickname:player?.nickname||null,best});
      }
      if(request.method!=='POST')return fail('method',405);
      if(!signed)return fail('login',401);
      if(request.headers.get('origin')!==url.origin||request.headers.get('x-geoquest')!=='1'||
         !/^application\/json(?:;|$)/i.test(request.headers.get('content-type')||''))return fail('origin',403);
      if(Number(request.headers.get('content-length'))>2048)return fail('payload',413);
      const raw=await request.text();
      if(raw.length>2048)return fail('payload',413);
      let body;try{body=JSON.parse(raw)}catch{return fail('payload')}
      if(!body||typeof body!=='object'||Array.isArray(body))return fail('payload');
      // Private preview only. The client cannot supply a score, identity or question.
      if(action==='benchmarks'&&trials.length){
        const commands=[];
        for(const t of trials){
          const key='@bench/'+t.name;
          commands.push(sql('INSERT OR IGNORE INTO players(uid,nickname,handle,created_at) VALUES(?,?,?,?)',key,t.name,key,now));
          for(const mode of ['campus','food']){
            commands.push(sql('INSERT OR IGNORE INTO personal_bests(uid,mode,points,elapsed,achieved) SELECT uid,?,?,?,? FROM players WHERE handle=? AND uid=?',
              mode,t[mode].points,t[mode].elapsed,now,key,key));
          }
        }
        await db.batch(commands);
        return reply({count:trials.length});
      }
      if(action==='profile'){
        const nick=typeof body.nickname==='string'?body.nickname.normalize('NFKC').trim():'';
        if(!/^[\p{L}\p{N}][\p{L}\p{N}_-]{1,15}$/u.test(nick))return fail('invalidName');
        const saved=await sql('INSERT INTO players (uid,nickname,handle,created_at) VALUES(?,?,?,?) ON CONFLICT(uid) DO UPDATE SET nickname=excluded.nickname,handle=excluded.handle',
          uid,nick,nick.toLowerCase(),now).run().catch(e=>{
            if(/unique constraint failed.*handle/i.test(String(e)))return null;
            throw e;
          });
        return saved?reply({nickname:nick}):fail('taken',409);
      }
      if(action==='start'){
        if(!validMode(body.mode))return fail('mode');
        if(!await sql('SELECT 1 AS valid FROM players WHERE uid=?',uid).first())return fail('register',403);
        const token=crypto.randomUUID(),ids=chooseFive(body.mode==='food'?food:campus);
        const run={mode:body.mode,created:now,ids,step:0,started:null,hints:0,points:0,elapsed:0};
        await sql('INSERT INTO active_games(uid,token,revision,run) VALUES(?,?,0,?) ON CONFLICT(uid) DO UPDATE SET token=excluded.token,revision=0,run=excluded.run',uid,token,JSON.stringify(run)).run();
        return reply({token,ids});
      }
      if(!['ready','hint','answer'].includes(action)||typeof body.token!=='string')return fail('action');
      const rec=await sql('SELECT revision,run FROM active_games WHERE uid=? AND token=?',uid,body.token).first();
      if(!rec)return conflict();
      const g=JSON.parse(rec.run);
      if(now-g.created>3600000)return conflict();
      // An interrupted reply may be retried. The retry only returns the original result.
      if(action==='answer'&&g.last&&body.index===g.step-1)return reply(g.last);
      if(g.step!==body.index||g.step>=5)return conflict();
      let result={};
      if(action==='ready'){
        if(g.started===null)g.started=now;
        result.elapsed=now-g.started;
      }else{
        if(g.started===null)return conflict();
        if(action==='hint'){
          if(![1,2].includes(body.level)||body.level>g.hints+1)return fail('level');
          g.hints=Math.max(g.hints,body.level);
          result.hints=g.hints;
        }else{
          if(!Number.isFinite(body.x)||!Number.isFinite(body.y)||body.x<0||body.x>850||body.y<0||body.y>500)return fail('pick');
          result=grade(byId.get(g.ids[g.step]),body,Math.max(0,now-g.started),g.hints);
          g.points+=result.score;g.elapsed+=result.elapsed;g.step++;
          g.hints=0;g.started=null;
          result.completed=g.step===5;g.last=result;
        }
      }
      const data=JSON.stringify(g);
      const ops=[sql('UPDATE active_games SET run=?,revision=revision+1 WHERE uid=? AND token=? AND revision=?',data,uid,body.token,rec.revision)];
      if(result.completed){
        // The best score is written in the same transaction as the final answer.
        ops.push(sql('INSERT INTO personal_bests (uid,mode,points,elapsed,achieved) SELECT uid,?,?,?,? FROM active_games WHERE uid=? AND token=? AND revision=? AND run=? ON CONFLICT(uid,mode) DO UPDATE SET points=excluded.points,elapsed=excluded.elapsed,achieved=excluded.achieved WHERE excluded.points>points OR (excluded.points=points AND excluded.elapsed<elapsed)',
          g.mode,g.points,g.elapsed,now,uid,body.token,rec.revision+1,data));
      }
      const [change]=await db.batch(ops);
      return change.meta.changes===1?reply(result):conflict();
    }catch(e){
      console.error('GeoQuest database request failed',e.name);
      return fail('server',503);
    }
  };
}
