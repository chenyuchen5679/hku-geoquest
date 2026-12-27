import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {runInNewContext} from 'node:vm';
import assert from 'node:assert/strict';
const read=name=>readFileSync(new URL('../'+name,import.meta.url),'utf8');
const T=createRequire(import.meta.url)('../vendor/three.min.js');
// Construct the same scene graph without a GL device. Browser tests cover actual shaders.
class HeadlessRenderer{
  shadowMap={};capabilities={getMaxAnisotropy:()=>4};
  render(scene){
    let count=0;
    scene.traverse(o=>{
      if(!o.geometry)return;
      const v=o.geometry.attributes.position;
      assert(v.array.every(Number.isFinite));
      if(o.instanceMatrix)assert(o.instanceMatrix.array.every(Number.isFinite));
      count+=o.count||1;
    });
    console.log('Checked '+count+' objects with finite geometry and transforms.');
  }
}
const ctx=new Proxy({createLinearGradient:()=>ctx,createRadialGradient:()=>ctx,getImageData:()=>({data:[]})},{get:(o,k)=>o[k]||(()=>{})});
const env={THREE:{...T,WebGLRenderer:HeadlessRenderer},Path2D:class{},matchMedia:()=>({matches:false}),document:{createElement:()=>({getContext:()=>ctx})}};
const api=runInNewContext(['assets/world.js','assets/routes.js','campus3d.js'].map(read).join('\n')+'\ncreateCampus({})',env);
const stops=runInNewContext(read('tour.js').match(/const homePoints=(\[[\s\S]+?\]);/)[1]);
const valid=runInNewContext(read('places.js')+';PLACES.map(p=>p.id)');
api.render(524,1.66,108,0,0);
for(const [name,x,z,yaw] of stops){
  assert(valid.includes(name));assert(!api.blocked(x,z),'Obstructed starting point '+name);
  assert(!api.blocked(x+Math.sin(yaw),z-Math.cos(yaw)),'Obstructed first step '+name);
}
assert(api.blocked(524,126));
const path=runInNewContext(read('assets/world.js')+';CORRIDOR');
for(const line of [path,[[409,229],[408.9,244],[407.3,257.1]]]){
  for(let j=1;j<line.length;j++){
    const [a,b]=line[j-1],[c,d]=line[j];
    for(let s=0;s<=100;s++){
      const x=a+(c-a)*s/100,z=b+(d-b)*s/100;
      assert(!api.blocked(x,z),'Corridor blocked at '+x+','+z);
    }
  }
}
console.log('Walkable starts, University Street and A2 passed.');
