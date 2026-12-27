'use strict';
// Local coordinates match the game map. One unit is approximately one metre.
// The height profile and building details are visual reconstructions, not surveyed elevations.
function createCampus(canvas){
  const T=THREE, PI=Math.PI, tau=PI*2;
  const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
  const renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance',alpha:false});
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(66,1,.07,1550);
  renderer.outputColorSpace=T.SRGBColorSpace;
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate=false;
  scene.fog=new T.FogExp2(0xe1eef2,.0033);
  const light=new T.HemisphereLight(0xd7e7fe,0xffe3c1,1.66);
  const sun=new T.DirectionalLight(0xffe4b9,2.42);
  sun.castShadow=true;
  const mobile=matchMedia('(pointer:coarse)').matches;
  sun.shadow.mapSize.setScalar(mobile?1024:2048);
  Object.assign(sun.shadow.camera,{left:-49,right:49,top:49,bottom:-49,near:5,far:260});
  sun.shadow.bias=-.00019;sun.shadow.normalBias=.025;sun.shadow.radius=2;
  const fill=new T.DirectionalLight(0xd1e9ff,.66);fill.position.set(-39,49,86);
  scene.add(sun,sun.target,light,fill);
  let seed=12180;
  function rnd(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
  const pick=a=>a[Math.floor(rnd()*a.length)];
  const V=(...args)=>new T.Vector3(...args);
  function paint(w,h,draw,noise=0){
    const sheet=document.createElement('canvas');sheet.width=w;sheet.height=h;
    const g=sheet.getContext('2d');draw(g,w,h);
    if(noise){
      const im=g.getImageData(0,0,w,h);
      for(let i=0;i<im.data.length;i+=4){
        let m=(rnd()+rnd()-1)*noise;
        im.data[i]+=m;im.data[i+1]+=m;im.data[i+2]+=m;
      }
      g.putImageData(im,0,0);
    }
    const t=new T.CanvasTexture(sheet);t.colorSpace=T.SRGBColorSpace;
    t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t;
  }
  const flat=(color,opts={})=>new T.MeshLambertMaterial({color,...opts});
  const texture=(map,opts={})=>flat(0xffffff,{map,...opts});
  const geo={cube:new T.BoxGeometry(),pole:new T.CylinderGeometry(.5,.5,1,12),ball:new T.SphereGeometry(.5,12,9),round:new T.CylinderGeometry(.47,.53,1,18),plane:new T.PlaneGeometry()};
  const palette=new Map(),batches=new Map(),item=new T.Object3D();
  function mat(m){
    if(m.isMaterial)return m;
    if(!palette.has(m))palette.set(m,flat(m));
    return palette.get(m);
  }
  function instance(shape,m,x,y,z,w,h,d,a=0,r=0,b=0,casts=true){
    m=mat(m);
    const geometry=typeof shape==='string'?geo[shape]:shape;
    const key=[geometry.id,m.id,casts].join('/');
    if(!batches.has(key))batches.set(key,{geometry,m,casts,items:[]});
    item.position.set(x,y,z);item.rotation.set(b,a,r,'YXZ');item.scale.set(w,h,d);
    item.updateMatrix();batches.get(key).items.push(item.matrix.clone());
  }
  function box(m,x,y,z,w,h,d,a=0,r=0){instance('cube',m,x,y,z,w,h,d,a,r)}
  function pole(m,x,y,z,w,h){instance('pole',m,x,y,z,w,h,w)}
  function ball(m,x,y,z,w,h,d){instance('ball',m,x,y,z,w,h,d)}
  function mesh(g,m,casts=true){
    const obj=new T.Mesh(g,mat(m));obj.castShadow=casts;obj.receiveShadow=true;scene.add(obj);return obj;
  }

  function surface(x,y,z,w,d,m,angle=0,rw=3,rd=3){
    const geom=new T.PlaneGeometry(w,d);
    const uv=geom.attributes.uv;
    for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*w/rw,uv.getY(i)*d/rd);
    geom.rotateX(-PI/2);geom.rotateY(angle);geom.translate(x,y,z);
    mesh(geom,m,false);
  }
  function grain(c,n){return texture(paint(256,256,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h)},n))}
  function coursing(rows,cols,colors,mortar,n=20){
    return texture(paint(512,512,(g,w,h)=>{
      g.fillStyle=mortar;g.fillRect(0,0,w,h);
      const a=w/cols,b=h/rows;
      for(let j=0;j<rows;j++)for(let i=-1;i<cols;i++){
        const u=(i+j%2*.5)*a,v=j*b;
        g.fillStyle=pick(colors);g.fillRect(u+1,v+1,a-1.8,b-1.8);
        g.fillStyle='#fff2';g.fillRect(u+1,v+1,a-1.8,1);
      }
    },n));
  }
  const brick=coursing(32,12,['#934338','#a75342','#833b33','#934739','#9b5046','#a0584b'],'#b78170',28);
  const stone=coursing(7,3,['#eed8bf','#e1cbb2','#e6d0b9','#ecdbc8'],'#aa9384',11);
  const pave=coursing(16,8,['#b67d60','#b98064','#b67556','#a86c52','#b97f65','#bb8361'],'#745644',28);
  const plaza=coursing(7,4,['#c8a880','#d3af86','#dfbe93','#c6a482','#d6b392'],'#9d8063',27);
  const roof=coursing(18,5,['#4b4846','#544e49','#453f40','#625753'],'#372f2b',15);
  const render=grain('#e6d2be',16),cream=0xf6e6cd,edge=0xc6ae96,white=0xe4e3d8,metal=0x384442,iron=0x21302f,bronze=0x84644e;
  const glass=new T.MeshPhongMaterial({color:0x395463,specular:0xbedfdc,shininess:58});
  const railGlass=flat(0x79b5c0,{opacity:.34,transparent:true,depthWrite:false,side:T.DoubleSide});
  const skyUniforms={zen:{value:new T.Color(0x367fbd)},rim:{value:new T.Color(0xd6ecf7)},direction:{value:V(.47,.75,-.44).normalize()}};
  const sky=mesh(new T.SphereGeometry(1290,40,20),new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,uniforms:skyUniforms,
    vertexShader:'varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec3 p;uniform vec3 zen,rim,direction;
    float hash(vec2 p){return fract(sin(dot(p,vec2(43.4,33.2)))*12243.17);}
    float n(vec2 p){vec2 a=floor(p),b=fract(p);b=b*b*(3.-2.*b);
    return mix(mix(hash(a),hash(a+vec2(1,0)),b.x),mix(hash(a+vec2(0,1)),hash(a+1.),b.x),b.y);}
    void main(){vec3 d=normalize(p);float f=max(0.,dot(d,direction));
    vec3 c=mix(rim,zen,pow(max(0.,d.y),.48));vec2 u=d.xz/(max(0.,d.y)+.1)*2.;
    float cloud=n(u)*.52+n(u*2.2)*.25+n(u*5.)*.14+n(u*13.)*.09;
    c=mix(c,vec3(.98,.97,.94),smoothstep(.52,.76,cloud)*smoothstep(.02,.27,d.y)*.72);
    c+=vec3(1.,.84,.63)*(.26*pow(f,23.)+.55*pow(f,170.)+1.3*pow(f,1900.));
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
    }`
  }),false);
  sky.renderOrder=-1;
  function terrain(x,z){
    if(z<82)return Math.max(-45,(z-82)*.18);
    if(z<128)return 0;
    if(z<205)return (z-128)*6/77;
    if(z<296)return 6;
    return 6+(z-296)*.205+Math.sin((x-500)/78)*Math.min(4,(z-296)*.04);
  }
  const groundMap=paint(3400,2000,(g,w,h)=>{
    g.scale(4,4);g.fillStyle='#7d9b62';g.fillRect(0,0,850,500);
    for(let i=0;i<6500;i++){
      g.fillStyle=pick(['#5164341e','#abb86528','#42592924']);g.beginPath();g.arc(rnd()*850,rnd()*500,1+rnd()*5,0,tau);g.fill();
    }
    g.lineCap='round';g.lineJoin='round';
    for(let k=0;k<3;k++)for(const [width,d] of ROUTE_LINES[k]){
      const path=new Path2D(d);
      for(const [extra,c] of k?[[.8,'#8e887c'],[0,'#d3c6ad']]:[[3,'#ccc5b3'],[0,'#777b79']]){
        g.lineWidth=width+extra;g.strokeStyle=c;g.stroke(path);
      }
      if(!k){g.save();g.setLineDash([3,5]);g.lineWidth=.25;g.strokeStyle='#f8f6de';g.stroke(path);g.restore()}
    }
  });
  const land=new T.PlaneGeometry(850,500,170,100);land.rotateX(-PI/2);land.translate(425,0,250);
  const vertices=land.attributes.position;
  for(let i=0;i<vertices.count;i++)vertices.setY(i,terrain(vertices.getX(i),vertices.getZ(i))-6.2*below(vertices.getX(i),vertices.getZ(i)));
  land.computeVertexNormals();mesh(land,texture(groundMap),false);
  box(0x81adc0,430,-49,30,2400,5,2200);
  const hill=new T.PlaneGeometry(2000,680,84,20);hill.rotateX(-PI/2);hill.translate(425,0,820);
  const hv=hill.attributes.position;
  for(let i=0;i<hv.count;i++){
    const x=hv.getX(i),k=hv.getZ(i);
    hv.setY(i,33+(k-480)*.39+Math.min(k-480,120)*(.22*Math.cos(x/87)+.11*rnd()));
  }
  hill.computeVertexNormals();mesh(hill,0x42715b,false);
  // Collision polygons, plus a few pedestrian-scale obstructions.
  const solids=[],posts=[];
  function rect(x,z,w,d){solids.push({left:x-w/2,right:x+w/2,top:z-d/2,bottom:z+d/2})}
  function inside(p,x,z){
    let result=false;
    for(let i=0,j=p.length-1;i<p.length;j=i++){
      const [a,b]=p[i],[u,v]=p[j];
      if((b>z)!==(v>z)&&x<(u-a)*(z-b)/(v-b)+a)result=!result;
    }
    return result;
  }
  function blocked(x,z){
    if((x>526.3&&x<533.7&&z>104&&z<108)||(x>545&&x<547.78&&z>199&&z<254))return true;
    if(x>159.7&&x<193.2&&z<216.1+.11066*(x-176.5)&&z>207)return true;
    if(x>184&&x<230&&z>237.3+.03296*(x-210)&&z<243)return true;
    if(x>487.25&&x<489.4&&z>287&&z<302)return true;
    const onBridge=z>227.8&&z<253.2&&Math.abs(x-408.85+Math.max(0,z-244)*.135)<2.47;
    if(below(x,z)>.01&&z<247&&!onBridge)return true;
    if(z>=247&&z<253.2&&x>400&&x<414&&!onBridge)return true;
    return x<65||z<78||x>799||z>472||solids.some(s=>x>s.left-.25&&x<s.right+.25&&z>s.top-.25&&z<s.bottom+.25&&(!s.p||inside(s.p,x,z)||inside(s.p,x+.32,z)||inside(s.p,x-.32,z)||inside(s.p,x,z-.32)||inside(s.p,x,z+.32)))||posts.some(([u,v,r])=>Math.abs(x-u)<r&&Math.hypot(x-u,z-v)<r);
  }
  // Recess the road and the landscaped bank beneath the A2 pedestrian deck.
  function below(x,z){
    return Math.min(1,Math.max(0,Math.min((x-341)/7,(430-x)/6,(z-195)/11,(255-z)/8)));
  }
  const windowTiles=[];
  function facade(base,frame,mode){
    return texture(paint(768,768,(g,w,h)=>{
      g.fillStyle=base;g.fillRect(0,0,w,h);
      for(let i=0;i<4;i++)for(let j=0;j<4;j++){
        const x=i*192,y=j*192;const top=mode===1?16:34;
        g.fillStyle='#2621205c';g.fillRect(x,y,192,9);
        g.fillStyle='#fff3';g.fillRect(x,y+184,192,6);
        g.fillStyle=frame;g.fillRect(x+10,y+top-6,172,135);
        for(let a=0;a<3;a++){
          const u=x+14+a*56,v=y+top;
          const gl=g.createLinearGradient(u,v,u+14,v+124);
          gl.addColorStop(0,'#182f3a');gl.addColorStop(.14,pick(['#30536b','#365269','#4d656b']));
          gl.addColorStop(.64,pick(['#748687','#607a7f','#36515c','#25414a']));
          gl.addColorStop(1,'#1b343a');g.fillStyle=gl;g.fillRect(u,v,52,125);
          if(rnd()<.35){
            const n=10+rnd()*101;
            g.fillStyle=pick(['#dfceb975','#ddd8c386','#81909baa']);g.fillRect(u,v,52,n);
            g.fillStyle='#3333';for(let l=0;l<n;l+=5)g.fillRect(u,l+v,52,1.5);
          }
          g.fillStyle=frame;g.fillRect(u,v+33,52,4);
          g.fillStyle='#fffc';if(rnd()<.23)g.fillRect(u+2,v+20,38,2.4);
        }
        g.fillStyle='#29222157';g.fillRect(x+8,y+top+129,179,7);
        g.fillStyle='#fff6';g.fillRect(x+6,y+top+125,182,4);
        g.fillStyle='#1a1c203d';g.fillRect(x,y,3,192);
      }
    },13),{side:T.DoubleSide});
  }
  windowTiles.push(facade('#d8d3bf','#67675d',0),facade('#9c6351','#322e2c',0),facade('#879caa','#d4d9d1',1),facade('#d9d8cf','#393734',1));
  function wrapWall(p,lo,hi,material,w=3.4,h=3.9){
    const points=[],uvs=[];
    for(let i=0;i<p.length;i++){
      const [x,z]=p[i],[u,v]=p[(i+1)%p.length],len=Math.hypot(u-x,v-z);
      const nx=Math.max(1,Math.round(len/w))/4,ny=Math.max(1,Math.round((hi-lo)/h))/4;
      points.push(x,lo,z,u,lo,v,x,hi,z,x,hi,z,u,lo,v,u,hi,v);
      uvs.push(0,0,nx,0,0,ny,0,ny,nx,0,nx,ny);
    }
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(points,3));g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));g.computeVertexNormals();
    mesh(g,material);
  }
  const red=[33,34,49,50,51,52,38,42,41,46,96,89];
  const classic=[33,34,50,52,96,89];
  for(const [id,h,outlinePoints] of FOOTPRINTS){
    // Trim the podium corner so its colonnade leaves the mapped turn clear.
    const p=id===23?[[302,247],[334,247],[341,257],[341,271],[302,271]]:
      id===166?outlinePoints.map(([x,z])=>[x,Math.min(274.4,z)]):outlinePoints;
    if([7,111,144,154,178,179,90].includes(id))continue;
    const xs=p.map(q=>q[0]),zs=p.map(q=>q[1]);
    const left=Math.min(...xs),right=Math.max(...xs),top=Math.min(...zs),bottom=Math.max(...zs);
    solids.push({left,right,top,bottom,p});
    const x=(left+right)/2,z=(top+bottom)/2;
    const base=terrain(x,z),bottomY=terrain(x,top)-1.1;
    const y=base+h;
    const historic=classic.includes(id),cl=red.includes(id)?1:[165,47,196,177,176].includes(id)?2:3;
    wrapWall(p,bottomY,y,windowTiles[cl],historic?4:3.1,historic?4.2:3.8);
    const outline=new T.Shape(p.map(a=>new T.Vector2(a[0],-a[1])));
    const topGeo=new T.ExtrudeGeometry(outline,{depth:.44,bevelEnabled:false});
    topGeo.rotateX(-PI/2);topGeo.translate(0,y,0);mesh(topGeo,historic?0x675750:0xb9b9aa);
    if(h>20)box(0xa7a99f,x,y+1.5,z,(right-left)*.38,3,(bottom-top)*.4);
    for(let i=0;i<p.length;i++){
      const [a,b]=p[i],[c,d]=p[(i+1)%p.length],len=Math.hypot(c-a,d-b);
      if(len<3)continue;
      const angle=Math.atan2(b-d,c-a);
      const rim=cl===1?0xb08874:cl===2?0xced9d5:0xe0dfcf;
      const n=Math.max(1,Math.round((y-bottomY)/(historic?4.2:3.8)));
      for(let j=1;j<=n;j++){
        box(rim,(a+c)/2,bottomY+(y-bottomY)*j/n,(b+d)/2,len+.1,id===45?.58:.23,id===45?1.75:.64,angle);
      }
      if(len>9){
        const posts=Math.max(2,Math.round(len/(historic?4.6:6)));
        for(let j=0;j<=posts;j++){
          const u=j/posts;box(rim,a+(c-a)*u,(bottomY+y)/2,b+(d-b)*u,.39,y-bottomY+.25,.64,angle);
        }
      }
    }
  }
  // Surrounding high rises seen above Bonham Road and at the harbour edge.
  for(let i=0;i<104;i++){
    const x=20+rnd()*850,z=52-rnd()*205,w=12+rnd()*23,h=30+rnd()*98;
    if(x>464&&x<594&&z>-10)continue;
    const base=terrain(x,z),m=windowTiles[i%4];
    instance('cube',m,x,base+h/2,z,w,h,w*.71);
    box(0xc3c6bf,x,base+h+2,z,w*.6,4,w*.45);
    for(let j=0;j<5;j++)box(i%2?0xccb9a3:0xc5c9c3,x-w*.48+j*w*.24,base+h/2,z,w*.047,h+.45,w*.76);
  }

  // The north facade is built from individual recessed windows, balconies,
  // stone courses, a portico and a stepped octagonal tower.
  function panel(m,x,y,z,w,h,angle=PI){
    instance('plane',m,x,y,z,w,h,1,angle,0,0,false);
  }
  function sign(cn,en,x,y,z,w,h,a=PI,bg='#113b35'){
    const map=paint(768,176,(g,width,height)=>{
      g.fillStyle=bg;g.fillRect(0,0,width,height);g.fillStyle='#f4bd4b';g.fillRect(0,0,14,height);
      g.fillStyle='#fdfff4';g.textAlign='center';g.font='bold 62px sans-serif';g.fillText(cn,width/2,75,width-60);
      g.font='bold 41px Arial';g.fillText(en,width/2,139,width-50);
    });
    panel(texture(map,{emissive:0x282724,emissiveMap:map}),x,y,z,w,h,a);
  }
  const clockMat=texture(paint(512,512,(g)=>{
    g.translate(256,256);g.fillStyle='#262d38';g.fillRect(-256,-256,512,512);
    g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff3d0';g.font='bold 44px Georgia';
    for(let i=1;i<=60;i++){g.rotate(PI/30);g.fillRect(-2,-227,i%5?4:9,i%5?8:15);
      if(i%5===0)g.fillText(['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'][i/5%12],0,-175)}
    g.rotate(PI/3);g.fillRect(-9,-169,18,196);g.rotate(-PI*.64);g.fillRect(-13,-118,26,137);
    g.beginPath();g.arc(0,0,19,0,tau);g.fill();
  }));
  const sash=texture(paint(384,512,(g,w,h)=>{
    g.fillStyle='#371f1d';g.fillRect(0,0,w,h);
    for(let j=0;j<3;j++)for(let i=0;i<2;i++){
      const u=i*174+24,v=j*158+24;
      const gradient=g.createLinearGradient(0,v,32,v+148);
      gradient.addColorStop(0,'#211d20');gradient.addColorStop(.29,'#423d41');gradient.addColorStop(1,'#655655');
      g.fillStyle=gradient;g.fillRect(u,v,159,144);
      g.fillStyle='#16141a80';g.fillRect(u,v,159,22);
      for(let k=0;k<12;k++){g.fillStyle='#c2b59810';g.fillRect(u+k*13,v,6,144)}
      g.fillStyle='#fff4';g.fillRect(u,v,2,144);
    }
  },8));
  const arch=new T.Shape();
  arch.moveTo(-1.34,0);arch.quadraticCurveTo(0,1.32,1.34,0);arch.lineTo(1.34,-.34);
  arch.quadraticCurveTo(0,.84,-1.34,-.34);arch.closePath();
  const archGeo=new T.ExtrudeGeometry(arch,{depth:.36,bevelEnabled:false,curveSegments:16});
  function pediment(x,y,z,width,height){
    const p=new T.Shape();p.moveTo(-width/2,0);p.lineTo(0,height);p.lineTo(width/2,0);p.closePath();
    const g=new T.ExtrudeGeometry(p,{depth:.84,bevelEnabled:false});g.translate(x,y,z);mesh(g,stone);
    box(cream,x,y,z,width+.7,.39,1.9);
    for(const s of [-1,1])box(cream,x+s*width/4,y+height/2,z-.16,Math.hypot(width/2,height)+.38,.3,1.4,0,-s*Math.atan2(height,width/2));
  }
  function column(x,z,base,ht,r){
    box(edge,x,base+.28,z,r*2.95,.56,r*2.95);
    box(cream,x,base+.68,z,r*2.6,.31,r*2.6);
    pole(cream,x,base+.94,z,r*2.64,.21);
    instance('round',render,x,base+ht/2+.12,z,r*2,ht-1.42,r*2);
    pole(edge,x,base+ht-.69,z,r*2.19,.16);
    pole(cream,x,base+ht-.48,z,r*2.44,.28);
    box(cream,x,base+ht-.18,z,r*2.84,.32,r*2.84);
    for(const u of [-.93,.93])ball(cream,x+u*r,base+ht-.43,z-r*1.03,r*.8,r*.8,r*.73);
  }
  function parapet(x,y,z,w){
    box(cream,x,y+.8,z,w,.16,.25);box(edge,x,y+.09,z,w,.18,.32);
    const n=Math.floor(w/.39);
    for(let i=0;i<n;i++){
      const u=x-w/2+w*(i+.5)/n;
      pole(render,u,y+.45,z,.11,.65);ball(cream,u,y+.36,z,.22,.38,.22);
    }
  }
  function heritageWing(x,z,ww,depth,front=false){
    rect(x,z+depth/2,ww,depth);
    const scaledBrick=brick.map.clone();scaledBrick.repeat.set(ww/3.03,17/2.77);scaledBrick.needsUpdate=true;
    box(texture(scaledBrick),x,8.65,z+depth/2,ww,17,depth);
    box(stone,x,2.42,z+depth/2,ww+.22,4.84,depth+.14);
    box(roof,x,17.4,z+depth/2,ww,1,depth);
    for(const [level,h,over,m] of [[.42,.84,.45,edge],[1,.16,.57,cream],[4.8,.36,.8,cream],[5.1,.19,.5,edge],[15.49,.25,.6,edge],[15.84,.47,.88,cream],[16.3,.22,1.25,edge],[16.6,.36,1.56,cream],[17.38,.16,.4,cream]]){
      box(m,x,level,z+depth/2,ww+over,h,depth+over);
    }
    const count=Math.round(ww/3.42);
    for(let i=0;i<count;i++){
      const px=x-ww/2+ww*(i+.5)/count;
      for(let j=0;j<3;j++){
        const cy=[2.71,7.37,12.45][j],wid=j?1.64:1.83,ht=j?3.18:2.3;
        box(0x392624,px,cy,z-.111,wid+.13,ht+.11,.16);panel(sash,px,cy,z-.21,wid,ht);
        box(cream,px,cy-ht/2-.05,z-.22,wid+.41,.19,.56);
        if(j){
          box(cream,px,cy+ht/2+.13,z-.22,wid+.36,.27,.43);
          box(edge,px,cy+ht/2+.31,z-.27,wid+.54,.11,.46);
        }else{
          instance(archGeo,cream,px,cy+1.41,z-.44,.86,.8,1);
          box(cream,px,cy+1.54,z-.41,.29,.54,.5);
        }
      }
    }
    if(front){
      const cnt=Math.round(ww/4.5);
      box(render,x,4.8,z-.88,ww,.44,2);
      box(0xb79c89,x,10.15,z-.83,ww,.32,1.7);
      for(let i=0;i<=cnt;i++){
        const u=x-ww/2+i*ww/cnt;
        column(u,z-1.44,5.04,10.72,.4);
        if(i<cnt){
          parapet(u+ww/cnt/2,5.02,z-1.53,ww/cnt-.77);
          box(cream,u+ww/cnt/2,11.04,z-1.61,ww/cnt,.08,.08);
          for(let k=1;k<14;k++)pole(cream,u+ww/cnt*k/14,10.65,z-1.61,.034,.79)
        }
      }
      box(cream,x,15.84,z-1.1,ww+1,.59,2.95);box(edge,x,16.3,z-1.1,ww+1.3,.24,3.3);
      box(cream,x,16.62,z-1.1,ww+1.6,.32,3.48);parapet(x,16.79,z-2,ww);
    }else{
      for(let s of [-1,1]){
        box(render,x+s*(ww/2-.32),10.35,z-.23,.85,10.43,.64);
        for(let j=0;j<19;j++)box(cream,x+s*(ww/2-.3),5.46+j*.54,z-.4,j%2?.75:1.05,.46,.5);
      }
      pediment(x,16.78,z-.16,ww,ww*.18);
    }
  }
  surface(525,.038,115,114,26,plaza,0,4.6,4.6);
  surface(523,.041,115,80,1.37,pave);
  for(const s of [-1,1]){
    heritageWing(524+s*33.7,123.9,16.45,36.7);
    heritageWing(524+s*17.1,126.3,17.3,10.4,true);
    heritageWing(524+s*36.66,160,10.54,35.2);
    heritageWing(524+s*20.3,184,21.7,11.1);
  }
  heritageWing(524,122.2,17.3,14.2);
  heritageWing(524,183,19.5,12);
  box(brick,524,9,158,10.5,18,49);rect(524,158,10.5,49);
  box(brick,524,8,157,76,16,9);rect(524,157,76,9);
  // Portico, stairs and deep entrance.
  box(0x302523,524,2.31,121.8,5.45,4.62,.58);panel(sash,524,2.22,121.41,4.03,4.38);
  for(let i=0;i<6;i++)box(stone,524,.07+i*.138,117.6+i*.36,10.5-i*.18,.15,3.5);
  for(let s of [-1,1])for(const d of [2.95,4.28]){
    const x=524+s*d;
    column(x,119.1,.84,4.48,.34);
    column(x,119.1,5.57,10.51,.48);
    posts.push([x,119.1,.76]);
  }
  box(stone,524,5.37,120.54,10.6,.63,4.7);parapet(524,5.66,118.46,5.34);
  box(render,524,16.12,120.39,11.1,.83,4.45);
  sign('香 港 大 學','THE UNIVERSITY OF HONG KONG',524,4.65,118.17,4.51,.79,PI,'#2e4038');
  pediment(524,16.78,118.37,10.98,2.44);
  for(let i=0;i<4;i++){
    const a=i*PI/2;
    const px=524+3.18*Math.sin(a),pz=124.2+3.18*Math.cos(a);
    instance(new T.CircleGeometry(1,48),clockMat,px,21.17,pz,1.34,1.34,1,a);
    instance(new T.TorusGeometry(1,.09,6,48),cream,px,21.17,pz,1.4,1.4,1,a);
  }
  box(stone,524,19.94,124.2,6.26,6.2,6.26);
  for(let i of [-1,1])for(let j of [-1,1])column(524+3*i,124.2+3*j,16.73,6.44,.32);
  for(const [y,w,h] of [[17.6,7.24,.46],[23.27,7.7,.48],[23.75,7.18,.38],[27.66,5.56,.3],[28,5.89,.34],[30.84,4.12,.3]]){
    instance(new T.CylinderGeometry(w/2,w/2,h,8),cream,524,y,124.2,1,1,1,PI/8);
  }
  for(let i=0;i<8;i++){
    const a=i*PI/4;
    for(const [y,r,h,d] of [[25.7,2.2,3.8,.48],[29.6,1.43,2.86,.31]]){
      pole(cream,524+Math.cos(a)*r,y,124.2+Math.sin(a)*r,d,h);
      pole(edge,524+Math.cos(a)*r,y+h*.39,124.2+Math.sin(a)*r,d*1.36,.21);
    }
  }
  pole(0x976858,524,25.55,124.2,3.48,3.9);pole(0x59463d,524,29.48,124.2,1.94,2.75);
  ball(cream,524,30.94,124.2,3.72,3.46,3.72);
  pole(white,524,34.45,124.2,.073,4.2);
  // Hung Hing Ying Building across the forecourt.
  box(render,533,6,98.5,45,12,10.4);rect(533,98.5,45,10.4);
  box(cream,533,11.9,98.5,45.7,.58,11.4);
  for(let x=513;x<554;x+=3)for(let y of [3.54,8.95])panel(sash,x,y,103.74,1.59,3.05,0);
  ball(cream,530,12.3,102,14,8,13);
  for(let x=524;x<=536;x+=3)column(x,107,.1,10,.48);
  box(stone,530,10.4,104.3,13.8,.84,7.46);rect(530,105.1,13,3.3);
  sign('孔慶熒樓','HUNG HING YING BUILDING',530,9.04,107.81,6.52,1.04,0);

  // Passages follow the surveyed centre line, including the S bend beside A2.
  const bridgeLine=[[409,228],[408.9,244],[407.3,257.1]];
  function clearPath(x,z,limit){
    for(const line of [CORRIDOR,bridgeLine])for(let i=1;i<line.length;i++){
      const [u,v]=line[i-1],dx=line[i][0]-u,dz=line[i][1]-v;
      const k=clamp(((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz),0,1);
      if(Math.hypot(u+k*dx-x,v+k*dz-z)<limit)return false;
    }
    return true;
  }
  function corridor(coords,station=false){
    let idx=0;
    for(let i=1;i<coords.length;i++){
      const [x,z]=coords[i-1],[tx,tz]=coords[i];
      const dx=tx-x,dz=tz-z,len=Math.hypot(dx,dz),a=Math.atan2(-dz,dx);
      const w=station?5.65:6.1;
      const local=(u,v)=>[x+u*dx/len-v*dz/len,z+u*dz/len+v*dx/len];
      function beam(m,u,y,v,l,h,d){
        const [b,c]=local(u,v);
        box(m,b,6+y,c,l,h,d,a);
      }
      const [cx,cz]=local(len/2,0);
      surface(cx,6.052,cz,len+.02,w,station?plaza:pave,a,2.46,2.46);
      for(const s of [-1,1]){
        const v=(w/2-.13)*s;
        beam(white,len/2,3.83,v,len+.26,.41,.35);
        beam(metal,len/2,.093,v,len,.086,.24);
        const garden=!station&&i===5&&s===-1;
        if(garden){
          beam(edge,(len-9)/2,.33,v,len-9,.55,.73);
          for(let k=0;k<len;k+=.87){
            const [px,pz]=local(k,v);if(!clearPath(px,pz,2.1))continue;ball(pick([0x428241,0x679a38,0x477535]),px,6.69,pz,.94,.67,.74);
          }
        }
        if(s<0||station||i>=6){
          for(let j=0;j<len;j+=.55){
            const [px,pz]=local(j+.275,v);
            if(!clearPath(px,pz,2.51)||(px>485&&px<486.9&&pz>291.1&&pz<298.2))continue;
            beam(metal,j+.275,1.16,v,.558,.082,.083);
            beam(railGlass,j+.275,.65,v,.553,.97,.035);
          }
        }
        for(let j=0;j<=Math.floor(len/4.5);j++){
          const u=j*len/Math.max(1,Math.floor(len/4.5));
          const [poleX,poleZ]=local(u,v);
          if(!clearPath(poleX,poleZ,2.19)||(poleX>485&&poleX<486.9&&poleZ>291.1&&poleZ<298.2))continue;
          beam(station?0xb9c7c9:white,u,1.96,v,.37,3.85,.36);
          beam(metal,u,.22,v,.42,.38,.41);
          const [px,pz]=local(u,v);posts.push([px,pz,.45]);
        }
      }
      if(station){
        beam(0xc2bcb5,len/2,4.03,0,len,.19,w+.2);
        for(let v of [-1.5,0,1.5]){
          beam(metal,len/2,3.91,v,len,.11,.16);
          beam(new T.MeshBasicMaterial({color:0xfff3d3}),len/2,3.855,v,len,.05,.11);
        }
        for(const v of [-1.25,1.25])beam(edge,len/2,.068,v,len,.027,.21);
      }else{
        beam(railGlass,len/2,4.08,0,len,.05,w);
        for(let v of [-1.7,-.7,.68,1.68])beam(white,len/2,4.02,v,len,.095,.065);
        for(let u=2.8;u<len-1;u+=5.4){
          beam(metal,u,.058,0,1.58,.014,3.2);
          for(let k=-1;k<=1;k++)beam(0x77afae,u+.5*k,.069,0,.474,.016,3.09);
        }
      }
      for(let j=0;j<len;j+=station?1.55:1.08){
        beam(station?0x555453:white,j,3.99,0,station?.036:.083,station?.09:.14,w+.15);
        if(!station&&idx++%5===0)beam(white,j,3.79,0,.25,.26,w+.23);
      }
    }
  }
  corridor(CORRIDOR);
  corridor(bridgeLine,true);
  rect(407.6,223,14,10.1);
  box(0x667984,407.6,9.52,223,14,7.13,10.1);
  box(0xb7c1bc,407.6,13.15,223,14.6,.49,10.5);
  for(let i=-1;i<=1;i++){
    box(glass,408.9+3.44*i,7.62,228.21,3.26,3.23,.35);
    box(white,408.9+3.44*i,7.62,228.41,.07,3.16,.09);
  }
  sign('港大站    A2','HKU Station     ↑',408.9,9.35,231.8,4.94,.88,0,'#21303a');
  sign('大學街    ←   圖書館     百周年校園   →','University Street      Main Library     ·     Centennial Campus',407.3,9.3,254.4,5.4,.79,PI);
  function forwardSign(x,y,z,a){
    sign('圖書館   ↑    中山廣場','Main Library    ·    Sun Yat-sen Place',x,y,z,4.04,.82,a);
    sign('百周年校園   ↑   智華館','Centennial Campus   ·   Chi Wah',x+.02,y,z,4.04,.82,a+PI);
  }
  forwardSign(379.3,9.24,256.11,-PI/2);
  forwardSign(354.15,9.24,255.35,-PI/2);
  forwardSign(461.2,9.24,295.92,-PI/2);
  surface(376,6.025,256.9,64,16.6,pave,.028,2.6,2.6);
  for(let u=360;u<388;u+=4){
    box(metal,u+1.9,7.78,260.81,3.88,3.5,.24);
    for(let j=0;j<3;j++)box(glass,u+.74+j*1.12,7.56,260.59,1.07,2.9,.12);
    box(cream,u,7.72,260.36,.35,3.54,.43);
  }
  sign('黃克競樓','HAKING WONG BUILDING',374,9.25,260.5,5.6,.86);
  sign('港大站  A2  ↑','HKU Station   ·   45 m',366,9.27,255.7,3.54,.75,-PI/2,'#303c47');
  surface(181,6.035,243,133,76,pave,0,3.32,3.32);
  surface(557,6.036,246,34,92,pave,0,3,3);
  surface(510,6.032,280,57,6,pave,0,3,3);
  surface(410,6.031,249.5,30,8,pave,.08,3,3);
  surface(645,6.021,229,122,18,plaza,0,4,4);
  for(const [x,z,w] of [[556,246,19],[610,234,43],[163,223,32],[201,226,30]]){
    const a=x<300?PI/2:0;
    box(white,x,12,z,w,.7,4.37,a);
    box(0x869b9a,x,13.29,z,w,2.31,4.03,a);
    box(white,x,14.57,z,w,.27,4.43,a);
    for(let i=-w/2;i<w/2;i+=2.9)box(white,x+i*Math.cos(a),13.29,z-i*Math.sin(a),.18,2.47,4.09,a);
  }
  sign('中山廣場','SUN YAT-SEN PLACE',562.28,9.2,242,5.7,.89,-PI/2);
  sign('綜合大樓','COMPOSITE BUILDING',322,9.3,246.8,7.11,1.02);
  // Deck edges, beams and the lower approach below the station bridge.
  box(0x898b86,376,5.6,255.8,64,.85,16.53,.028);
  box(0x9ca5a2,408.4,5.67,241.7,5.68,.67,28.5,-.047);
  box(0x747973,407.6,3.03,223,14,6.06,10.08);
  for(let x=346;x<=402;x+=8)box(0x9b998e,x,2.72,251,.84,6.16,.9);
  for(let z of [231,241,249]){
    box(0x939996,408.7,2.59,z,1.3,6.2,1.32);
    box(0xabafa4,408.7,5.01,z,5.47,.79,1.35);
  }
  for(let x=345;x<405;x+=2.8){
    const z=247.6+.028*(x-376);
    box(metal,x,6.61,z,.073,1.16,.073);
    box(metal,x+1.4,7.18,z,2.85,.065,.062,-.028);
    box(railGlass,x+1.4,6.63,z,2.8,1.05,.033,-.028);
  }
  const deckTiles=coursing(13,13,['#8ed0ca','#89bdb5','#82babb','#9fc6bb'],'#667f78',27);
  for(let u=347.5;u<413;u+=5.4)surface(u,6.082,255+(u-344.7)*.032,1.39,3,deckTiles,-.032,1.39,1.52);
  // Direction signs, steel hangers, handrails and a lit student notice board.
  for(const [u,v] of [[366,255.7],[379.3,256.1],[354.15,255.35],[461.2,295.92]]){
    for(const side of [-1,1])pole(metal,u,9.86,v+1.34*side,.033,.52);
  }
  const notice=texture(paint(768,384,(g,w,h)=>{
    g.fillStyle='#33463a';g.fillRect(0,0,w,h);
    g.font='bold 25px Arial';g.fillStyle='#faf8f3';g.fillText('HKU    /    CAMPUS LIFE      ·      校 園 資 訊',20,36);
    for(let i=0;i<13;i++)for(let j=0;j<2;j++){
      g.save();g.translate(i*58+35,120+j*156);g.rotate(rnd()*.15-.075);
      g.fillStyle=pick(['#f6b430','#a5c3e6','#ad5341','#d1d2d2','#fff5d0','#269996']);g.fillRect(-27,-61,56,126);
      g.fillStyle=pick(['#136464','#433b3b','#fbf5db','#325b80']);g.fillRect(-22,-55,45,39);
      for(let k=0;k<10;k++)g.fillRect(-20,-10+6*k,rnd()*21+18,2);
      g.restore();
    }
  },10));
  for(let x of [363,372,383]){
    box(iron,x,7.78,260.3,4.25,1.98,.24);
    panel(notice,x,7.78,260.16,4.03,1.82);
    box(0xebc697,x,8.79,260.28,4.36,.085,.47);
  }
  for(let z=229;z<251;z+=1.45){
    for(let x of [406.13,411.77]){
      box(metal,x,7.73,z,.063,3.33,.093);
      box(railGlass,x,8.33,z,.028,2.64,1.42);
    }
    box(0x3f4b4f,409,9.884,z,5.72,.035,.036);
  }
  for(const side of [-1,1]){
    for(let x of [407.1,410.5])box(0x607170,x+side*.55,7.53,228.57,.06,2.94,.12);
    box(0xa2a9a9,408.9+side*1.7,7.46,228.62,.25,3,.19);
    pole(0x878982,408.9+side*.45,7.23,228.53,.055,.96);
  }
  const shadowMat=new T.MeshBasicMaterial({transparent:true,depthWrite:false,opacity:.57,map:paint(128,128,(g)=>{
    const c=g.createRadialGradient(64,64,0,64,64,64);c.addColorStop(0,'#20160bf5');c.addColorStop(.45,'#231a0d8e');c.addColorStop(1,'#19150a00');g.fillStyle=c;g.fillRect(0,0,128,128)
  })});
  function contact(x,y,z,w,d){instance('plane',shadowMat,x,y,z,w,d,1,0,0,-PI/2,false)}
  // Fine foliage: intersecting leaf cards with alpha-tested silhouettes; palm fronds are curved meshes.
  function leaves(base,colors){
    return texture(paint(256,256,g=>{
      for(let i=0;i<900;i++){
        const a=tau*rnd(),r=Math.sqrt(rnd()),x=128+107*Math.cos(a)*r,y=128+101*Math.sin(a)*r;
        g.fillStyle=i<300?base:pick(colors);g.beginPath();
        g.ellipse(x,y,5+rnd()*13,3+rnd()*6,PI*rnd(),0,tau);g.fill();
      }
    }),{side:T.DoubleSide,alphaTest:.54});
  }
  const leafs=[leaves('#274524',['#547930','#44652a','#749649','#426329']),leaves('#314e28',['#32632c','#438037','#829d44','#285629']),leaves('#273a21',['#314d27','#456530','#6f8841','#23402c'])];
  const blossoms=leaves('#4d6c34',['#d54c32','#ffb758','#a4342c','#8a412e','#4f743e']);
  const bark=grain('#675644',43);
  function shrub(x,y,z,w,h,flowers=false){
    const m=flowers?blossoms:pick(leafs);
    if(y<.6||y===6)contact(x,y+.061,z,w*1.4,w*.94);
    for(let a=0;a<3;a++)instance('plane',m,x,y+h*.44,z,w*1.26,h*1.3,1,a*PI/3,0,a===2?-.72:0);
  }
  function tree(x,z,ht=10,detail=false){
    const y=terrain(x,z)-6.2*below(x,z);
    if(detail)contact(x,y+.065,z,ht*.7,ht*.66);
    pole(bark,x,y+ht*.32,z,ht*.046,ht*.68);
    posts.push([x,z,ht*.023+.24]);
    const count=detail?14:4;
    for(let j=0;j<count;j++){
      const a=tau*j/count;const h=ht*(.58+rnd()*.34),r=ht*(.1+rnd()*.21);
      if(detail)instance('pole',bark,x+Math.cos(a)*r/2,y+h-ht*.17,z+Math.sin(a)*r/2,ht*.018,Math.hypot(r,ht*.34),ht*.018,-a,-Math.atan2(r,ht*.34));
      const u=x+Math.cos(a)*r,v=z+Math.sin(a)*r;
      for(let k=0;k<(detail?3:2);k++)instance('plane',pick(leafs),u,y+h,v,ht*(detail?.46:.76),ht*(detail?.38:.66),1,a+k*1.3,rnd()*.46,k===2?-1.11:0);
    }
  }
  const palmTex=texture(paint(512,128,(g)=>{
    g.strokeStyle='#7c8c50';g.lineWidth=4;g.beginPath();g.moveTo(0,64);g.lineTo(512,64);g.stroke();
    for(let i=0;i<160;i++)for(const side of [-1,1]){
      const len=Math.sin(PI*i/160)**.48*(44+rnd()*19),u=i*3.08;
      g.strokeStyle=pick(['#34542e','#4c7131','#37633a','#6d904e','#739349','#558345']);g.lineWidth=2+rnd()*3;
      g.beginPath();g.moveTo(u,64);g.quadraticCurveTo(u+6,64+len*.75*side,u+25,64+len*side);g.stroke();
    }
  }),{alphaTest:.44,side:T.DoubleSide});
  const fronds=[];
  for(let j=0;j<3;j++){
    const frond=new T.PlaneGeometry(1,1,17,5);frond.rotateX(-PI/2);
    const a=frond.attributes.position;
    for(let i=0;i<a.count;i++){
      const u=a.getX(i)+.5,v=a.getZ(i);
      a.setXYZ(i,u,(.73+j*.29)*u-u*u*1.44-Math.abs(v)*.26,v);
    }
    frond.computeVertexNormals();fronds.push(frond);
  }
  function palm(x,z,height){
    const y=terrain(x,z)+.04;
    posts.push([x,z,.45]);
    instance('round',0x917e67,x,y+height/2,z,.29,height,.29);
    for(let i=0;i<height-.5;i+=.3)pole(0x715f49,x,y+i,z,.305,.031);
    pole(0x637044,x,y+height-.37,z,.42,1.1);
    for(let k=0;k<23;k++){
      const r=2.25+rnd()*1.43;
      instance(fronds[k%3],palmTex,x,y+height,z,r,r*.96,.85+rnd()*.7,k*2.4,rnd()*.25,0);
    }
  }
  const benchWood=grain('#995633',22);
  function bench(x,y,z,a=0){
    const slat=benchWood;
    contact(x,y+.03,z,a?1.6:3.16,a?3.16:1.42);
    function part(m,u,v,d,w,h,l,lean=0){
      instance('cube',m,x+u*Math.cos(a)+d*Math.sin(a),y+v,z+d*Math.cos(a)-u*Math.sin(a),w,h,l,a,0,lean);
    }
    for(let i=0;i<6;i++)part(slat,0,.46,-.24+i*.085,1.97,.045,.076);
    for(let i=0;i<4;i++)part(slat,0,.56+i*.106,.21+i*.016,1.97,.087,.04,.17);
    for(let s of [-.78,.78]){
      part(iron,s,.425,0,.066,.058,.6);
      for(let v of [-.21,.21])part(iron,s,.208,v,.05,.41,.062);
      part(iron,s,.68,.27,.046,.52,.045,.17);
    }
    rect(x,z,a? .66:2,a?2:.66);
  }
  const lampGlass=new T.MeshBasicMaterial({color:0xfff9e3});
  function lantern(x,z){
    const y=terrain(x,z);
    pole(iron,x,y+1.85,z,.071,3.7);
    pole(iron,x,y+.34,z,.16,.68);pole(iron,x,y+.088,z,.29,.18);
    box(iron,x,y+3.6,z,1.56,.057,.074);
    for(let u of [-.66,.66]){
      pole(iron,x+u,y+3.72,z,.12,.28);pole(lampGlass,x+u,y+3.99,z,.33,.5);pole(iron,x+u,y+4.26,z,.39,.066);
    }
    posts.push([x,z,.33]);
  }
  for(let i=0;i<6;i++){
    const x=511+i*5.25;
    box(cream,x,5.41,103.9,4.8,.25,.72);
  }
  box(cream,533,6.33,103.9,46,.47,.75);
  box(edge,533,.41,103.91,46,.82,.61);
  for(let x=511;x<556;x+=3){
    box(render,x+.46,5.96,103.88,.51,11.91,.61);
    box(edge,x+.46,1.14,103.88,.62,.33,.72);
    box(cream,x+.46,10.98,103.92,.62,.46,.8);
  }
  for(const x of [493,499,505.5,513,536,543,550,554]){
    palm(x,120.68,8.3+rnd()*4);shrub(x,0,120.68,2,.96);
  }
  for(let x of [493,504,539,550]){
    lantern(x,118.31);
    bench(x+1.75,.04,118.93);bench(x+4,.04,118.93);
    box(edge,x+2.4,.26,120.35,8,.43,1.45);
    rect(x+2.4,120.35,8,1.46);
    for(let j=-4;j<4;j+=.48)shrub(x+j+2.4,.27,119.91,1.3,.84,j%2<.6);
  }
  for(const [x,z,w,d] of [[508,108,14,3],[546,108,9,2],[529,113,5,2.3],[563,116,7,3],[488,112,8,2.3]]){
    box(edge,x,.21,z,w,.41,d);rect(x,z,w,d);
    for(let j=0;j<w;j+=.74)shrub(x-w/2+j+.36,.39,z,1.77,1.06,j%2<.6);
  }
  for(const [x,z,h] of [[486,114,13],[501,108,13],[563,115,14],[570,144,15],[476,130,12],[550,220,12],[560,231,10],[558,238,8],[554,255,11],[583,294,14],[349,246,12],[379,244,10],[395,244,13],[421,248,10],[230,231,11],[205,219,12]])tree(x,z,h,true);
  for(const z of [217,230,239,253]){
    lantern(551,z);bench(552,6,z+1.5,PI/2);
    for(let i=0;i<8;i++)shrub(560+Math.sin(i)*1.09,6,z+Math.cos(i)*1.09,1.47,1.08,i%3===0);
  }
  for(let i=0;i<585;i++){
    const x=69+rnd()*722,z=83+rnd()*385;
    if((z>95&&z<144&&x>479&&x<569)||(x>123&&x<738&&z>180&&z<319)||blocked(x,z))continue;
    if(x>118&&x<204&&z>95&&z<202)continue;
    if(ROUTE_LINES.length&&x>464&&x<578&&z<210)continue;
    tree(x,z,5+rnd()*10);
  }
  for(let x=98;x<780;x+=7)tree(x,465+rnd()*25,12+rnd()*13);
  for(let i=0;i<26;i++)tree(350+rnd()*47,209+rnd()*23,8+rnd()*7);
  for(let i=0;i<59;i++)shrub(345+i,6.41,252.12+i*.032,.95,.87);
  for(let i=0;i<16;i++)shrub(544.8,6.05,220+i*.83,1.34,1.07,i%4===0);
  for(let i=0;i<11;i++)shrub(558,6.04,231+i*.66,1.09,1.01);
  for(let i=0;i<32;i++)shrub(571.3+.43*Math.sin(i*.25),terrain(571,120+i*2),120+i*2,2.55,1.43,i%3===2);
  for(let i=0;i<13;i++)shrub(523+i*1.3,0,107.72,1.35,1.11);
  // Local coordinates for the four entrance studies. u runs along the facade,
  // v is measured out from its threshold. The tiled podium is at y=6.
  const satin=0xc5c5bd,soffit=0xded9cc,amber=0xe3bb68;
  const whiteLight=new T.MeshBasicMaterial({color:0xfff4d4});
  const glazing=texture(paint(512,512,(g,w,h)=>{
    const v=g.createLinearGradient(0,0,0,h);
    v.addColorStop(0,'#adc9d2');v.addColorStop(.28,'#637d82');v.addColorStop(.6,'#273f44');v.addColorStop(1,'#556164');
    g.fillStyle=v;g.fillRect(0,0,w,h);
    for(let i=0;i<23;i++){
      const x=rnd()*520,y=130+rnd()*200;
      g.fillStyle=pick(['#16251646','#20382566','#4c653c43']);
      g.beginPath();g.arc(x,y,12+rnd()*56,0,tau);g.fill();
    }
    for(let j=0;j<3;j++){
      g.fillStyle='#ecf8e3a1';g.fillRect(45+j*165,82,84,5);
      g.fillStyle='#18242555';g.fillRect(15+j*165,0,6,h);
    }
    g.fillStyle='#edc19a30';g.fillRect(0,357,512,95);
    g.fillStyle='#f1f2fc24';g.beginPath();g.moveTo(155,0);g.lineTo(0,475);g.lineTo(0,202);g.lineTo(70,0);g.fill();
  },14));
  function frontage(x,z,a){
    const c=Math.cos(a),s=Math.sin(a);
    const at=(u,v)=>[x+u*c+v*s,z-u*s+v*c];
    function part(m,u,y,v,w,h,d){
      const [px,pz]=at(u,v);box(m,px,y+6,pz,w,h,d,a);
    }
    function label(cn,en,u,y,v,w,h,bg){
      const [px,pz]=at(u,v);part(iron,u,y,v-.046,w,h,.08);sign(cn,en,px,6+y,pz,w,h,a,bg);
    }
    function opening(u,base=0,depth=.34){
      part(metal,u,base+1.57,depth,5.42,3.14,.24);
      for(let j=-2;j<2;j++){
        const p=u+1.29*(j+.5);
        part(glazing,p,base+1.48,depth+.15,1.245,2.83,.075);
        part(satin,p-.64,base+1.5,depth+.22,.07,2.97,.11);
        part(white,p,base+1.28,depth+.2,1.24,.032,.045);
      }
      for(let i of [-1,1]){
        part(satin,u+i*.16,base+1.35,depth+.32,.042,.95,.062);
        for(let d of [.95,1.72])part(metal,u+i*.16,base+d,depth+.26,.043,.06,.18);
      }
      part(satin,u,base+2.98,depth+.205,5.48,.25,.21);
      part(iron,u,base+2.88,depth+.36,.38,.14,.14);
      part(satin,u,base+.11,depth+.24,5.5,.17,.14);
    }
    function row(n,y,v,h,spacing){
      for(let j=-n;j<n;j++){
        part(glazing,(j+.5)*spacing,y,v,spacing-.04,h,.11);
        part(satin,j*spacing,y,v+.071,.062,h,.15);
      }
    }
    const barrier=(u,v,r)=>posts.push([...at(u,v),r]);
    return {part,at,label,opening,row,barrier};
  }
  // The Jockey Club Tower, a covered brick entrance with overhead directions.
  {
    const {part:P,at,label,opening,barrier}=frontage(210,238.28,PI-.03296);
    P(brick,8,2.41,0,56,4.85,.75);
    for(let u=-18;u<36;u+=3.5)P(brick,u,2.31,.36,3.5,4.61,.19);
    P(soffit,7,4.79,3.8,56,.54,9.4);
    P(iron,7,4.4,.64,56,.34,.12);
    opening(0,0,.65);
    label('賽馬會教學樓','THE JOCKEY CLUB TOWER',0,3.66,.69,5.88,.93,'#81402a');
    for(let u=-16;u<=34;u+=5){
      P(satin,u,2.3,7.9,.67,4.61,.73);
      P(iron,u,.26,7.9,.71,.52,.77);barrier(u,7.9,.64);
      P(whiteLight,u,4.483,4.86,1.12,.06,.27);
      P(whiteLight,u,4.483,1.99,.23,.06,.23);
      P(white,u,4.44,3.53,.077,.13,8.97);
    }
    for(let u of [-8,8,18,28]){
      const [px,pz]=at(u,.71);
      P(metal,u,1.8,.64,4.94,2.09,.12);
      panel(notice,px,7.8,pz,4.8,1.97,PI-.03296);
    }
    for(let i=-2;i<=2;i++)P(amber,7,.065,4.85+i*.076,56,.026,.046);
    for(let u of [-1,1])P(metal,u*1.53+3.7,4.16,5.53,.047,.86,.058);
    label('平台   ·   大學街 (上層)','CENTRAL PODIUM   /   UPPER UNIVERSITY STREET',3.7,3.51,5.57,3.66,.81);
  }
  // Shaw Tower glass entrance, deep colonnade, stairs and handrails.
  {
    const {part:P,at,label,opening,row,barrier}=frontage(176.5,211.19,-.11066);
    P(metal,0,5.42,-.16,34,11,.52);
    row(11,2.59,.28,3.53,1.55);
    row(11,7.43,.31,5.57,1.55);
    for(let h of [4.54,5.07,10.42])P(soffit,0,h,.41,34.2,.29,.55);
    for(let i=0;i<13;i++)P(satin,0,5.4+i*.062,.42,34,.034,.068);
    for(let i=0;i<6;i++){
      const v=4.97-i*.295;
      P(0xbd8361,0,(i+1)*.071,(v-.23)/2,33.43,(i+1)*.142,v+.23);
      P(0xd8aa86,0,(i+1)*.142,v,33.42,.023,.095);
    }
    opening(0,.85,.66);label('逸夫教學樓','RUN RUN SHAW TOWER',0,4.15,1.04,5.54,.71,'#4c514f');
    for(let u=-15;u<16;u+=6){
      const [x,z]=at(u,3.88);
      P(brick,u,.85,3.87,1.3,1.72,2.2);pole(satin,x,11.91,z,1.05,9.04);
      for(let j=0;j<5;j++)pole(0xaba59c,x,8.19+j*1.81,z,1.072,.034);
      barrier(u,3.88,.79);
    }
    for(let u of [-11,-5,5,11]){
      for(let v of [3.37,4.88])P(satin,u,v>4?.54:1.25,v,.05,.99,.05);
      const [x,z]=at(u,4.125);
      instance('cube',satin,x,7.39,z,.058,.066,1.93,-.11066,0,.441);
    }
    P(railGlass,0,10.8,2.9,34,.14,6.38);
    for(let u=-17;u<=17;u+=1.36)P(white,u,10.68,2.9,.13,.3,6.54);
    for(let v of [.1,2,4,6])P(white,0,10.66,v,34,.4,.25);
    P(white,0,10.53,5.7,34,.69,.99);
    for(let i=-2;i<=2;i++)P(amber,0,.061,5.82+i*.067,34,.021,.041);
  }
  // Main Library. Continuous concrete sunshades and a glazed entrance.
  {
    const {part:P,opening,at}=frontage(545.68,225.86,1.52205);
    P(0x343c3b,0,2.47,.32,54,5.26,1.09);
    for(let j=0;j<6;j++){
      let y=4.15+j*3.73;
      P(white,0,y,.87,55,2.36,1.22);
      P(soffit,0,y+1.22,1.08,55,.23,2.35);
      P(0x31444a,0,y+1.99,.47,55,1.29,.71);
      for(let u=-27;u<27;u+=1.5)P(metal,u,y+1.99,.89,.046,1.29,.106);
      for(let u=-27;u<27;u+=5)P(0xb4b4ac,u,y,1.49,.025,2.29,.018);
    }
    opening(0,.02,1.03);
    for(let u of [-9.25,9.25]){
      P(white,u,1.51,1.03,8.22,3.01,.64);
      const [x,z]=at(u,1.38);panel(notice,x,7.56,z,6.11,1.54,1.52205);
    }
    const libraryName=texture(paint(768,196,(g,w,h)=>{
      g.fillStyle='#e5e5de';g.fillRect(0,0,w,h);g.textAlign='center';g.fillStyle='#242623';
      g.font='bold 61px Arial';g.fillText('M A I N   L I B R A R Y',384,89,720);
      g.font='bold 49px sans-serif';g.fillText('圖   書   館',384,157);
    }));
    const [x,z]=at(0,1.508);panel(libraryName,x,10.21,z,6.23,1.63,1.52205);
    for(let u of [-3.73,3.73]){
      const [x,z]=at(u,1.88);pole(iron,x,6.43,z,.78,.88);shrub(x,6.84,z,1.39,.94);posts.push([x,z,.5]);
    }
    for(let j=0;j<2;j++){
      const [px,pz]=at(0,1.59+j*.43);surface(px,6.057+j*.004,pz,7.12,.48,stone,1.52205,3,.42);
    }
  }
  // Brick pitched-roof visitor centre. Place the courtyard pavers on the hillside.
  {
    const x=151.5,z=173.5,y=terrain(x,z);
    box(brick,x,y+1.46,z,17.1,4.72,9.1);rect(x,z,17.1,9.1);
    const gable=new T.Shape();gable.moveTo(-4.55,0);gable.lineTo(0,2.39);gable.lineTo(4.55,0);gable.closePath();
    const g=new T.ExtrudeGeometry(gable,{depth:17.13,bevelEnabled:false});
    g.rotateY(PI/2);g.translate(142.94,y+3.79,z);mesh(g,brick);
    for(let side of [-1,1]){
      instance('cube',brick,x,y+4.9,z+side*2.48,17.84,.22,5.68,0,0,side*.485);
      for(let i=-42;i<=42;i++){
        instance('pole',i%4?0x9a4437:0xae5847,x+i*.209,y+5.04,z+side*2.49,.119,5.75,.119,0,0,PI/2+side*.485);
      }
      box(0x6b302b,x,y+3.51,z+side*4.95,17.9,.19,.24);
    }
    box(0x944238,x,y+6.31,z,18,.27,.29);
    for(let i=-3;i<=3;i++){
      const u=x+i*2.24;
      box(0x472e28,u,y+1.88,178.11,2.12,2.41,.22);
      panel(sash,u,y+1.88,178.25,1.94,2.25,0);
      box(0x5f3826,u,y+1.62,178.65,.155,3.94,.155);
    }
    box(metal,160.14,y+1.59,z, .23,3.12,2.58);
    for(let i of [-1,1])panel(glazing,160.28,y+1.51,z+.62*i,1.13,2.76,PI/2);
    sign('港大訪客中心','HKU VISITOR CENTRE',160.19,y+4.89,z,3.95,.87,PI/2,'#552e24');
    box(0x694236,151.25,y+.67,179.14,18,.55,.48);rect(151.25,179.14,18,.48);
    box(brick,151.25,y+.86,179.14,18.12,.18,.56);
    for(let i=0;i<5;i++){
      const u=160.64+i*3.09;
      for(let v of [171,176.02]){
        box(white,u,y+1.61,v,.18,4.24,.18);posts.push([u,v,.35]);
      }
      box(white,u,y+3.71,173.5,.2,.18,5.54);
    }
    for(let v of [171,176])box(white,166.74,y+3.61,v,13.85,.2,.22);
    box(railGlass,166.74,y+3.82,173.5,13.9,.11,5.77);
    const paving=new T.PlaneGeometry(62,36,12,8);paving.rotateX(-PI/2);paving.translate(155,0,183);
    const p=paving.attributes.position,uv=paving.attributes.uv;
    for(let i=0;i<p.count;i++){
      p.setY(i,terrain(p.getX(i),p.getZ(i))+.042);
      uv.setXY(i,p.getX(i)/3.2,p.getZ(i)/3.2);
    }
    paving.computeVertexNormals();mesh(paving,pave,false);
    const circle=texture(paint(1024,1024,(g)=>{
      g.translate(512,512);
      for(let j=0;j<=26;j++){
        const r=18+j*19,n=Math.max(6,Math.round(r*tau/41));
        g.lineWidth=19;g.strokeStyle='#755047';g.beginPath();g.arc(0,0,r,0,tau);g.stroke();
        for(let k=0;k<n;k++){
          g.lineWidth=17.5;g.strokeStyle=j%5===0?'#d3ac87':pick(['#aa644c','#9a5644','#a36b51','#96604b']);
          g.beginPath();g.arc(0,0,r,k/n*tau,(k+.952)/n*tau);g.stroke();
        }
      }
    },15),{alphaTest:.5});
    instance('plane',circle,165,terrain(165,182)+.062,182,14,14.04,1,0,0,-PI/2-Math.atan(6/77),false);
    // The court opens towards a belt of trees and the northern hillside.
    for(let k=0;k<16;k++)tree(127+k*3.97,159+rnd()*6,9+rnd()*7,k%4===0);
    for(let u of [137,172,175])tree(u,179,10,true);
    for(let u of [127,146.5,166,191]){
      const w=11+rnd()*5,h=55+rnd()*14;
      wrapWall([[u,99],[u+w,99],[u+w,115],[u,115]],0,h,windowTiles[0],2.19,3.25);
      box(soffit,u+w*.5,h,107,w,.54,16);
      for(let i=0;i<6;i++)box(0xd8b393,u+w*i/5,h/2,115.26,.56,h+.5,1.19);
      rect(u+w*.5,107,w,16);
    }
  }
  for(const [x,z] of [[153,220],[175,224],[186,229],[220,227],[230,218],[141,228]]){
    box(render,x,6.29,z,3.4,.51,3.4);rect(x,z,3.39,3.39);
    tree(x,z,9.8,true);
    for(let j=0;j<11;j++)shrub(x+1.1*Math.cos(j),6.54,z+1.1*Math.sin(j),1.38,1.12,j%5===0);
    bench(x,6,z-2.05);
  }
  for(let x of [148,164,179,194,208,224])lantern(x,225);
  for(let k=0;k<14;k++)tree(109+rnd()*6,196+k*2,11+rnd()*6);
  // Science building entrance on the east side of the bend.
  box(brick,488.58,8.18,294.7,1.42,5.92,15.4,-.047);
  frontage(488.2,294.7,-PI/2).opening(0,.02,.58);
  surface(486.16,6.072,294.7,3.6,6.9,pave);
  sign('許愛周科學館','HUI OI CHOW SCIENCE BUILDING',487.57,9.68,294.7,6.42,1.02,-PI/2,'#7a372a');

  // Ventilation plant, parapet strips and rooftop cooling units add roof detail at pedestrian and aerial scales.
  for(const [id,h,p] of FOOTPRINTS){
    if(h<=20)continue;
    const average=i=>p.reduce((n,q)=>n+q[i],0)/p.length;
    const u=average(0),v=average(1),y=terrain(u,v)+h;
    for(let j=-1;j<=1;j++){
      box(0xb1b2a8,u+j*2.6,y+3.6,v,2.37,1.1,2.35);
      pole(0x556465,u+j*2.6,y+4.19,v,1.74,.15);
      for(let k=-3;k<=3;k++)box(0xc9c9bf,u+j*2.6+k*.21,y+4.29,v,.054,.08,1.7);
    }
  }
  // One instanced draw per material/geometry pair, including all mullions and slats.
  for(const {geometry,m,casts,items} of batches.values()){
    const obj=new T.InstancedMesh(geometry,m,items.length);
    items.forEach((matrix,i)=>obj.setMatrixAt(i,matrix));
    obj.castShadow=casts&&!m.transparent;obj.receiveShadow=true;obj.computeBoundingSphere();scene.add(obj);
  }
  batches.clear();
  let lastX=-1000,lastZ=-1000,evening=false;
  function daylight(warm){
    evening=warm;lastX=-1000;
    skyUniforms.zen.value.set(warm?0x61799b:0x397fbe);
    skyUniforms.rim.value.set(warm?0xffbf8c:0xd5eefa);
    light.color.set(warm?0xb8c6e3:0xd7e7fe);light.intensity=warm?1.32:1.45;
    sun.color.set(warm?0xffae67:0xfff1df);sun.intensity=warm?3.21:2.75;
    lampGlass.color.set(warm?0xffdf91:0xfcf8df);
    scene.fog.color.set(warm?0xebc7b6:0xcde2ec);
  }
  daylight(false);
  return {
    terrain,blocked,daylight,
    resize(w,h){
      renderer.setPixelRatio(Math.min(devicePixelRatio,mobile?1.35:1.6,Math.sqrt(2650000/(w*h))));
      renderer.setSize(w,h,false);camera.aspect=w/h;camera.fov=camera.aspect<.85?76:64;camera.updateProjectionMatrix();
    },
    render(x,y,z,yaw,pitch){
      camera.position.set(x,y,z);camera.rotation.set(pitch,-yaw,0,'YXZ');sky.position.copy(camera.position);
      if(Math.hypot(lastX-x,lastZ-z)>10){
        lastX=x;lastZ=z;
        const line=evening?V(-81,39,-48):V(52,76,-55);
        sun.target.position.set(x,terrain(x,z),z);sun.position.copy(sun.target.position).add(line);
        skyUniforms.direction.value.copy(line.normalize());renderer.shadowMap.needsUpdate=true;
      }
      renderer.render(scene,camera);
    },
    dispose(){scene.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose();if(o.isInstancedMesh)o.dispose()});sun.shadow.dispose();renderer.dispose()}
  };
}
