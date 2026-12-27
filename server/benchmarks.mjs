// Fixed synthetic traces, in metres and seconds. The same five targets per mode
// allow paired comparisons of just one variable (pin, hint or confirmation time).
export function benchmarks(campus,food,grade){
  const decks={
    campus:['main','a2','podium','sun','swire'],
    food:['food-tai','food-cym','food-samgor','food-urban','food-subway']
  };
  const near=[4,6,8,11,5],quick=[4,5,5,4,5],slow=[18,24,26,20,22];
  const set=[
    ['Iris',near,slow,0],
    ['Leo',[24,19,25,23,21],quick,0],
    ['Mika',near,quick,0],
    ['Noah',near,slow,1],
    ['Echo',near,slow,2],
    ['Finn',[48,31,64,53,28],[8,12,7,6,9],0],
    ['June',[76,22,144,56,90],[14,22,24,31,10],[1,0,2,1,0]],
    ['Kai',[212,94,295,126,62],[80,12,92,36,17],[2,0,2,1,1]]
  ];
  return set.map(([name,distances,times,usage])=>{
    const player={name};
    for(const mode of Object.keys(decks)){
      const questions=decks[mode].map((id,i)=>{
        const target=(mode==='food'?food:campus).find(p=>p.id===id);
        const sign=target.x<425?1:-1;
        const offset=mode==='food'?[1,-1,0,1,0][i]:0;
        const pick={x:target.x+sign*(distances[i]+offset),y:target.y};
        const h=Array.isArray(usage)?usage[i]:usage;
        const mark=grade(target,pick,(times[i]+(mode==='food'?3:0))*1000,h);
        return {id,pick,...mark};
      });
      const sum=k=>questions.reduce((s,q)=>s+q[k],0);
      player[mode]={points:sum('score'),elapsed:sum('elapsed'),questions};
    }
    return player;
  });
}
