'use strict';

// These rules are shared with the ranked game server.
function score(metres) {
  return Math.round(1000 * Math.exp(-Math.max(0, metres - 25) / 130));
}
function grade(target, pick, elapsed, hints) {
  const distance=Math.round(Math.hypot(pick.x-target.x,pick.y-target.y));
  const base=score(distance);
  const timeCost=Math.min(150,Math.max(0,Math.floor(elapsed/1000)-5)*2);
  const hintCost=hints*100;
  return {distance,elapsed,hints,base,timeCost,hintCost,score:Math.max(0,base-timeCost-hintCost)};
}
function chooseFive(places,random=Math.random){
  const a=[...places],sites=new Set(),chosen=[];
  for(let i=a.length-1;i>0;i--){
    const j=Math.floor(random()*(i+1));
    [a[j],a[i]]=[a[i],a[j]];
  }
  for(const p of a){
    if(p.restricted || sites.has(p.site||p.id))continue;
    chosen.push(p.id);sites.add(p.site||p.id);
    if(chosen.length===5)break;
  }
  return chosen;
}
