'use strict';
// Local scripts are loaded only when the player enters the 3D view.
const CampusTour=(()=>{
  let active=false,ready,view,showPlace,frame,now;
  let x,y,z,yaw,pitch,dirty=true,focus,labels=[];
  const root=$('#landscape'),tip=$('#tourTip'),dest=$('#dest'),pressed=new Set();
  const loadScript=src=>new Promise((resolve,reject)=>{
    const s=document.createElement('script');s.onload=resolve;s.onerror=reject;s.src=src;document.head.append(s)
  });
  const all=()=>[...PLACES,...ALBUMS,...FOOD];
  async function start(place,callback){
    active=true;showPlace=callback;
    ready??=Promise.all([loadScript('assets/world.js?v=3'),loadScript('vendor/three.min.js')]).then(setup);
    try{await ready}
    catch{
      ready=null;tip.textContent='加载失败，请刷新页面或检查解压后的文件是否完整。';return;
    }
    if(!active)return;
    stopFrame();active=true;moveTo(place);resize();now=performance.now();frame=requestAnimationFrame(loop);
  }
  function stopFrame(){cancelAnimationFrame(frame);pressed.clear();document.querySelectorAll('.pressed').forEach(e=>e.classList.remove('pressed'))}
  function stop(){active=false;stopFrame()}
  function moveTo(p,walk=false){
    focus=p||PLACES[0];
    const target=p||PLACES[0];
    const fromNorth=target.y<210;
    yaw=fromNorth?Math.PI:0;
    pitch=walk?.06:-.61;
    x=target.x;y=walk?6:85;z=target.y+(fromNorth?-1:1)*(walk?43:96);
    if(!walk&&target.id==='main'){yaw=3.48;pitch=-.41;x=570;y=66;z=10}
    if(walk){
      // Start in an open space with a clear sight line to the destination.
      let best=-Infinity;
      for(let i=0;i<20;i++)for(const r of [52,37,27,21]){
        const a=i*Math.PI/10,dx=Math.sin(a),dz=Math.cos(a);
        const u=target.x-r*dx,v=target.y+r*dz;
        if(u<1||v<1||u>849||v>499||floorAt(u,v)>4)continue;
        let clear=0;
        for(let t=1;t<r&&floorAt(u+t*dx,v-t*dz)<=4;t+=2)clear+=2;
        const rank=Math.min(clear,31)-Math.abs(r-38)*.2;
        if(rank>best){best=rank;x=u;z=v;y=6;pitch=.18;yaw=a}
      }
    }
    if(walk&&target.id==='main'){x=569;z=104;y=6;pitch=.19;yaw=-2.03}
    if(walk&&target.id==='university-street'){x=357;z=256;y=3;pitch=.01;yaw=Math.PI*.5}
    dest.value=target.id;dirty=true;
  }
  function resize(){if(!view||!active)return;view.resize(root.clientWidth,root.clientHeight);dirty=true}
  function floorAt(u,v){
    let h=0;
    for(const [id,height,poly] of FOOTPRINTS)if(contains(poly,u,v))h=Math.max(h,id===111?19:height);
    if(Math.abs(u-524)<10&&v>=114&&v<=131)h=38;
    return h;
  }
  const zoom=k=>{y=clamp((y+8)/k-8,2.3+floorAt(x,z),380);dirty=true};
  function setup(){
    const canvas=document.createElement('canvas');
    const data=all();
    for(const [name,set] of [['校园',[...PLACES,...ALBUMS]],['美食',FOOD]]){
      const group=document.createElement('optgroup');group.label=name;
      for(const p of set)group.append(new Option(p.name,p.id));
      dest.append(group);
    }
    dest.onchange=()=>{moveTo(data.find(p=>p.id===dest.value));dest.blur()};
    $('#bird').onclick=()=>moveTo(focus);
    $('#ground').onclick=()=>moveTo(focus||PLACES[0],true);
    $('#north').onclick=()=>{yaw=0;dirty=true};
    labels=data.map(p=>{
      const btn=document.createElement('button');btn.textContent=p.name;btn.onclick=()=>showPlace(p);btn.hidden=true;
      $('#pins').append(btn);
      let h=17;
      for(const [id,height,poly] of FOOTPRINTS){
        if(contains(poly,p.x,p.y))h=Math.max(h,height+4);
      }
      if(p.id==='main')h=36;
      return {p,btn,h};
    });
    gestures(root,{drag:(a,b)=>{yaw+=a*.005;pitch=clamp(pitch+b*.004,-1.51,1.12);dirty=true},zoom});
    for(const btn of document.querySelectorAll('[data-key]')){
      const k=btn.dataset.key;
      btn.onpointerdown=e=>{e.preventDefault();btn.setPointerCapture(e.pointerId);pressed.add(k);btn.classList.add('pressed')};
      btn.onpointerup=btn.onlostpointercapture=btn.onpointercancel=()=>{pressed.delete(k);btn.classList.remove('pressed')};
    }
    const key=e=>({ArrowUp:'w',ArrowLeft:'a',ArrowDown:'s',ArrowRight:'d'}[e.key]||e.key.toLowerCase());
    document.addEventListener('keydown',e=>{
      if(!active||modal.open||e.ctrlKey||e.altKey||e.metaKey||e.target.tagName==='SELECT')return;
      const k=key(e);if(!['w','s','a','d','q','e'].includes(k))return;
      e.preventDefault();pressed.add(k);document.querySelector('[data-key="'+k+'"]').classList.add('pressed');
    });
    document.addEventListener('keyup',e=>{
      const k=key(e);if(!pressed.has(k))return;pressed.delete(k);
      document.querySelector('[data-key="'+k+'"]')?.classList.remove('pressed');
    });
    window.addEventListener('blur',()=>{pressed.clear();document.querySelectorAll('.pressed').forEach(e=>e.classList.remove('pressed'))});
    let gl=canvas.getContext('webgl2',{antialias:true})||canvas.getContext('webgl',{antialias:true});
    const img=new Image();img.src='assets/campus.svg?v=3';
    if(gl){
      try{view=makeScene(canvas,gl,img);root.append(canvas)}catch{gl=null}
    }
    if(!gl){const flat=document.createElement('canvas');view=software(flat);root.append(flat)}
    new ResizeObserver(resize).observe(root);
  }
  function contains(poly,u,v){
    let inside=false;
    for(let i=0,j=poly.length-1;i<poly.length;j=i++){
      const [a,b]=poly[i],[c,d]=poly[j];
      if((b>v)!==(d>v)&&u<(c-a)*(v-b)/(d-b)+a)inside=!inside;
    }
    return inside;
  }
  function loop(time){
    if(!active)return;
    const dt=Math.min(.07,(time-now)/1000);now=time;
    if(modal.open)pressed.clear();
    if(pressed.size){
      let t=dt*(12+y*.63),sx=Number(pressed.has('d'))-Number(pressed.has('a')),sz=Number(pressed.has('w'))-Number(pressed.has('s'));
      const u=clamp(x+t*(sx*Math.cos(yaw)+sz*Math.sin(yaw)),4,846);
      const v=clamp(z+t*(sx*Math.sin(yaw)-sz*Math.cos(yaw)),4,496);
      if(floorAt(u,z)+1.7<y)x=u;
      if(floorAt(x,v)+1.7<y)z=v;
      y=clamp(y+t*(Number(pressed.has('e'))-Number(pressed.has('q'))),floorAt(x,z)+2.3,380);
      dirty=true;
    }
    if(dirty){
      dirty=false;view.render();placeLabels();
      $('#north svg').style.transform='rotate('+(-yaw)+'rad)';
      $('#ground').classList.toggle('active',y<=12);$('#bird').classList.toggle('active',y>12);
    }
    frame=requestAnimationFrame(loop)
  }
  function project(u,v,w){
    const a=u-x,b=v-y,c=w-z,side=a*Math.cos(yaw)+c*Math.sin(yaw),ahead=a*Math.sin(yaw)-c*Math.cos(yaw);
    const depth=ahead*Math.cos(pitch)+b*Math.sin(pitch);
    const screenY=b*Math.cos(pitch)-ahead*Math.sin(pitch);
    const h=root.clientHeight,wid=root.clientWidth,focal=h/(2*Math.tan(Math.PI/6));
    return [wid/2+side*focal/depth,h/2-screenY*focal/depth,depth];
  }
  function placeLabels(){
    const taken=[],width=root.clientWidth,height=root.clientHeight;
    const max=y<=12?3:width<620?5:8;
    for(const obj of labels){
      const {p,btn,h}=obj;
      btn.hidden=true;
      obj.pos=project(p.x,y<12?Math.min(h,14):h,p.y);
      obj.priority=p===focus?-1:obj.pos[2];
    }
    for(const {p,btn,pos:[u,v,d]} of labels.sort((a,b)=>a.priority-b.priority)){
      if(p.menu&&p!==focus)continue;
      if(y<12&&p!==focus&&[.2,.4,.6,.8].some(f=>floorAt(x+(p.x-x)*f,z+(p.y-z)*f)>16))continue;
      const w=Math.max(38,p.name.length*7+17);
      if((y<12&&d>96)||d<6||v<100||v>height-92||u<w||u>width-w||taken.length>=max)continue;
      if(taken.some(([a,b,c])=>Math.abs(u-a)<w+c&&Math.abs(v-b)<46))continue;
      taken.push([u,v,w]);btn.style.left=u+'px';btn.style.top=v+'px';
      btn.hidden=false;btn.classList.toggle('near',p===focus);
    }
  }
  function makeScene(canvas,gl,img){
    const T=window.THREE,renderer=new T.WebGLRenderer({canvas,context:gl,antialias:true}),scene=new T.Scene(),camera=new T.PerspectiveCamera(60,1,.24,2400);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.7));
    scene.background=new T.Color(0xabe0f3);scene.fog=new T.FogExp2(0xcce9e9,.00195);
    scene.add(new T.HemisphereLight(0xfff5db,0xc1d7e1,2.03));
    const sun=new T.DirectionalLight(0xffefcc,2.28);sun.position.set(-300,510,-270);scene.add(sun);
    let seed=84742;
    const random=()=>((seed=1664525*seed+1013904223>>>0)/4294967296);
    const batches=new Map(),blockGeo=new T.BoxGeometry(1,1,1),ballGeo=new T.DodecahedronGeometry(.5,0),cylinder=new T.CylinderGeometry(.5,.5,1,12),cone=new T.ConeGeometry(.5,1,8);
    const basic=new T.MeshStandardMaterial({roughness:.88,metalness:0});
    function piece(geo,color,u,h,v,a,b,c,rotate=0,tilt=0){
      if(!batches.has(geo))batches.set(geo,[]);
      const o=new T.Object3D();o.position.set(u,h,v);o.scale.set(a,b,c);o.rotation.set(tilt,rotate,0,'YXZ');o.updateMatrix();
      batches.get(geo).push([o.matrix,new T.Color(color)])
    }
    const box=(...a)=>piece(blockGeo,...a);
    const turf=new T.MeshBasicMaterial({color:0xe2ecd3});
    const base=new T.Mesh(new T.PlaneGeometry(850,500),turf);
    base.rotation.x=-Math.PI/2;base.position.set(425,0,250);scene.add(base);
    function paint(){
      const tmp=document.createElement('canvas');tmp.width=3400;tmp.height=2000;
      const ctx=tmp.getContext('2d');ctx.drawImage(img,0,0,tmp.width,tmp.height);
      try{ctx.getImageData(0,0,1,1)}catch{return}
      const map=new T.CanvasTexture(tmp);map.colorSpace=T.SRGBColorSpace;
      map.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
      turf.color.set(0xffffff);turf.map=map;turf.needsUpdate=true;dirty=true
    }
    if(img.complete&&img.naturalWidth)paint();else img.onload=paint;
    box(0x91bd95,425,-1.7,250,2400,3,1200);
    box(0x6ec8dd,425,-1,-430,2600,1.5,500);
    // A single mesh for all repeated windows, trim, trees and railings of each geometry.
    function outline(poly,h,color,top){
      const shape=new T.Shape(poly.map(([a,b])=>new T.Vector2(a,-b)));
      const geo=new T.ExtrudeGeometry(shape,{depth:h,bevelEnabled:false});
      geo.rotateX(-Math.PI/2);
      const mesh=new T.Mesh(geo,[new T.MeshLambertMaterial({color:top}),new T.MeshLambertMaterial({color})]);
      scene.add(mesh);
      const shadow=new T.Mesh(new T.ShapeGeometry(shape),new T.MeshBasicMaterial({color:0x273a3a,opacity:.18,transparent:true,depthWrite:false}));
      shadow.rotation.x=-Math.PI/2;shadow.position.set(h*.16,.035,h*.12);scene.add(shadow)
    }
    function windows(poly,h,brick){
      poly.forEach(([u,v],i)=>{
        const [a,b]=poly[(i+1)%poly.length],l=Math.hypot(a-u,b-v),n=Math.floor(l/3.7),rot=-Math.atan2(b-v,a-u);
        if(n<1)return;
        for(let floor=3.4;floor<h-1;floor+=3.75){
          for(let j=0;j<n;j++){
            const f=(j+.5)/n;
            box(random()>.78?0x91b1b4:brick?0x494844:0x4b7380,u+(a-u)*f,floor,v+(b-v)*f,brick?1.4:2.6,brick?2.3:1.95,.32,rot);
          }
          if(!brick)box(0xffefd3,(u+a)/2,floor-1.33,(v+b)/2,l,.35,.72,rot);
        }
        box(brick?0xffe3bd:0xfaf2e5,(u+a)/2,h-.35,(v+b)/2,l,.57,.62,rot);
      });
    }
    for(const [id,h,poly] of FOOTPRINTS){
      if(id===111)continue;
      const red=[33,34,50,52,89,90,96,7,42,38,41,44].includes(id);
      const color=red?0xbb6952:[0xe7d2aa,0xd6cab9,0xf0e7cd,0xd5ddd7,0xb7cdc9][id%5];
      outline(poly,h,color,red?0xb45139:0xe6e2d8);
      if(h<10)continue;
      windows(poly,h,red);
      const u=poly.reduce((t,p)=>p[0]+t,0)/poly.length,v=poly.reduce((t,p)=>p[1]+t,0)/poly.length;
      if(contains(poly,u,v)&&h>21)box(0xc3bba9,u,h+1.4,v,9,2.8,7);
    }
    // Main Building and four open courts, central cupola facing Bonham Road.
    function wing(u,v,a,b){
      box(0xc65f40,u,7.6,v,a,15.2,b);
      for(const h of [1,7.9,14.6])box(0xffedc9,u,h,v,a+.6,.58,b+.6);
      for(let j=0;j<4;j++)box(0xb74932,u,15.35+j*.69,v,a>b?a+1-j:a+1-j*3,.78,b>a?b+1-j:b+1-j*3);
      windows([[u-a/2,v-b/2],[u+a/2,v-b/2],[u+a/2,v+b/2],[u-a/2,v+b/2]],15,true)
    }
    wing(524,131,84,15);wing(524,187,84,15);for(let u of [490,524,558])wing(u,159,16,41);wing(524,159,55,9);
    for(let a of [484,491,498,505,512,518,525,532,538,545,552,559,565])piece(cylinder,0xffe6bb,a,7.4,122.5,1.15,14.8,1.15);
    box(0xe4b48b,524,12,123,16,24,12);box(0xbd5737,524,22.5,123,13,6,12);
    for(const h of [1,14,18,25])box(0xffedcd,524,h,123,17,.8,13);
    for(let a of [518,522,526,530])piece(cylinder,0xffedd0,a,7.3,115.7,1,14,1);
    box(0x4b392c,524,4,116.9,6,8,.35);
    piece(cylinder,0xffefd5,524,21.6,116.6,5.8,.9,5.8,0,Math.PI/2);
    box(0x192f39,524,22.55,116, .25,2.1,.2);box(0x192f39,524.8,21.55,116,1.65,.24,.2);
    for(let j=0;j<8;j++)piece(cylinder,0xffefd5,524+4*Math.cos(j*.7854),28,123+4*Math.sin(j*.7854),.73,6,.73);
    piece(cylinder,0xffefcd,524,31,123,10,1,10);piece(ballGeo,0x496963,524,31.8,123,9.8,8,9.8);
    piece(cone,0xffd35b,524,37,123,1.5,6,1.5);
    function tree(u,v,r){
      piece(cylinder,0x70563d,u,r*.7,v,r*.23,r*1.4,r*.23);
      piece(ballGeo,[0x427e50,0x609841,0x31755b,0x82ad59][Math.floor(random()*4)],u,r*1.68,v,r*1.7,r*2.1,r*1.7);
      piece(ballGeo,0x85b550,u-r*.38,r*2.15,v,r,r*1.1,r);
    }
    for(let i=0;i<560;i++){
      const u=random()*850,v=320+random()*175;
      if(u<410||(v>450&&u>470&&u<689)||u>786)tree(u,v,2+random()*6);
    }
    for(let [u,v] of [[481,118],[503,116],[553,116],[569,119],[475,183],[578,179],[566,291],[596,290],[617,297],[690,291],[343,236],[420,268],[433,282],[685,217],[240,173],[121,169],[758,317],[670,386]])tree(u,v,3.7);
    for(let i=0;i<130;i++){
      let u=random()*1150-100,h=18+random()*85,v=-185+random()*154;
      box([0xc0c9c4,0xa8c6d1,0xdcd4c8][i%3],u,h/2,v,16,h,20);
      for(let j=4;j<h;j+=5)box(0x87a3ad,u,j,v+10.1,14,2,.25)
    }
    for(let i=0;i<36;i++)piece(ballGeo,0x81ac78,i*47-400,-65,700+random()*80,400,300+random()*180,450);
    const lengths=[CORRIDOR,[[409,226],[408,257]],[[192,112],[163,145],[165,178]],[[524,191],[520,212]],[[545,247],[563,247]],[[607,233],[631,234]],[[657,228],[712,201]]];
    for(const line of lengths)for(let i=1;i<line.length;i++){
      const [a,b]=line[i-1],[u,v]=line[i],len=Math.hypot(u-a,v-b),ang=-Math.atan2(v-b,u-a);
      const high=line!==CORRIDOR;
      box(high?0x78b5c5:0x188e76,(u+a)/2,high?5:.19,(b+v)/2,len+.6,high?.7:.32,high?4.3:5,ang);
    }
    for(const [geo,records] of batches){
      const group=new T.InstancedMesh(geo,basic,records.length);
      records.forEach(([matrix,color],i)=>{group.setMatrixAt(i,matrix);group.setColorAt(i,color)});scene.add(group);
    }
    return {resize(w,h){renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()},
      render(){camera.position.set(x,y,z);camera.rotation.set(pitch,-yaw,0,'YXZ');renderer.render(scene,camera)}}
  }
  // Perspective drawing for browsers without a GPU context. Uses the same camera and landmarks.
  function software(canvas){
    const ctx=canvas.getContext('2d');
    let width,height;
    return {
      resize(w,h){canvas.width=width=w;canvas.height=height=h},
      render(){
        const sky=ctx.createLinearGradient(0,0,0,height);
        sky.addColorStop(0,'#8bd1ed');sky.addColorStop(.57,'#e5fbfc');sky.addColorStop(1,'#bbdfa6');
        ctx.fillStyle=sky;ctx.fillRect(0,0,width,height);
        ctx.fillStyle='#aed3a0';ctx.fillRect(0,height*(.5+Math.tan(pitch)*.866),width,height*24);
        const layers=[];
        function face(points,color,dist=0){
          const a=points.map(p=>project(...p));if(a.some(p=>p[2]<.25))return;
          const d=a.reduce((v,p)=>v+p[2],0)/a.length;layers.push([d+dist,a,color])
        }
        const b=[...FOOTPRINTS,[333,32,[[518,115],[530,115],[530,130],[518,130]]]];
        for(const [id,h,g] of b){
          const red=[111,333,33,34,50,52,89,90].includes(id);
          face(g.map(([u,v])=>[u,h,v]),red?'#b8523a':'#fff0cb',-1);
          g.forEach(([u,v],i)=>{
            const [a,c]=g[(i+1)%g.length],l=Math.hypot(u-a,v-c);
            const wall=(bot,top,paint,dist=0)=>face([[u,bot,v],[a,bot,c],[a,top,c],[u,top,v]],paint,dist);
            wall(0,h,red?'#d5896c':Math.abs(a-u)>Math.abs(c-v)?'#e5d5b7':'#bfac91');
            if(l>6)for(let j=3;j<h-1;j+=4)wall(j,j+1.5,red?'#83482e':'#66858c',-14);
          });
        }
        for(let i=1;i<CORRIDOR.length;i++){
          const [a,b]=CORRIDOR[i-1],[u,v]=CORRIDOR[i],dx=u-a,dz=v-b,r=Math.hypot(dx,dz);
          face([[a-3*dz/r,0,b+3*dx/r],[a+3*dz/r,0,b-3*dx/r],[u+3*dz/r,0,v-3*dx/r],[u-3*dz/r,0,v+3*dx/r]],'#198472',1000);
        }
        for(const [,points,color] of layers.sort((a,b)=>b[0]-a[0])){
          ctx.beginPath();for(const [u,v] of points)ctx.lineTo(u,v);ctx.closePath();
          ctx.fillStyle=color;ctx.fill();ctx.strokeStyle='#17362c44';ctx.stroke();
        }
      }
    }
  }
  return {start,stop};
})();
