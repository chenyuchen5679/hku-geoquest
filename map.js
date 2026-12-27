'use strict';
const W = 850, H = 500;
const icon = name => '<svg aria-hidden="true"><use href="#i-'+name+'"/></svg>';
const clamp = (x,a,b) => Math.min(Math.max(x,a),b);
const $ = s => document.querySelector(s);
function button(id,label,symbol) {
  label=T(label);
  return '<button class="'+id+'" aria-label="'+label+'" title="'+label+'">'+icon(symbol)+'</button>';
}

// Pointer coordinates are local to the viewport, for mouse, pen and touch alike.
function gestures(el, {start,drag,zoom,tap}) {
  const points=new Map();
  let moved, origin, prev;
  function point(e) {
    const r=el.getBoundingClientRect();
    return [e.clientX-r.left,e.clientY-r.top];
  }
  function measure() {
    const [a,b]=points.values();
    if (!b) return [...a,0];
    return [(a[0]+b[0])/2,(a[1]+b[1])/2,Math.hypot(a[0]-b[0],a[1]-b[1])];
  }
  el.onpointerdown=e=>{
    if(e.button!==0) return;
    el.setPointerCapture(e.pointerId);
    if (!points.size) {moved=false;origin=point(e);start?.()}
    else moved=true;
    points.set(e.pointerId,point(e));prev=measure();
  };
  el.onpointermove=e=>{
    if (!points.has(e.pointerId)) return;
    points.set(e.pointerId,point(e));
    const [x,y,d]=measure();
    if (!moved && Math.hypot(x-origin[0],y-origin[1])<5) return;
    moved=true;
    drag(x-prev[0],y-prev[1]);
    if(d && prev[2]) zoom(d/prev[2],x,y);
    prev=[x,y,d];
  };
  el.onpointerup=el.onpointercancel=el.onlostpointercapture=e=>{
    if(!points.delete(e.pointerId)) return;
    if (points.size) prev=measure();
    else if(!moved && e.type==='pointerup') tap?.(...point(e));
  };
  el.onwheel=e=>{e.preventDefault();zoom(Math.exp(-clamp(e.deltaY,-100,100)*.0035),...point(e))};
}
// Coordinates are in the same north-up metre grid as the survey points.
// The last two values indicate the minimum display scale and road angle.
const labels=[
  [192,112,'C1','station'],[409,227,'A2','station'],[399,226,'A1','station',4.6],
  [312,242.6,'大学街','walkway'],[164,219,'百周年校园','district'],[604,222,'本部校园','district'],
  [344,300,'大学道','road',1.18,7],[278,184,'薄扶林道','road',0,27],
  [720,139,'般咸道','road',0,-10],[548,429,'大学道','road',0,3],
  [620,176,'东闸','gate',.78],[170,155,'百周年闸','gate',.85],[443,162,'西闸','gate',1.2],
  [372,233,'仲贤路','road',2.2,4],[360,220,'薄扶林道','road',2.8,2],
  [566,234,'中山广场','detail',1.85],[588,299,'荷花池','detail',1.5],
  [710,306,'月明泉','detail',1.65],[417,333,'大学道','road',2.75,42]
];
const landmarks=[
  [377,279,'黄克竞楼',.9],[516,223,'图书馆总馆',.86],[195,258,'赛马会教学楼',1],
  [277,268,'周亦卿楼',1.12],[322,258,'综合大楼',1.28],[446,208,'嘉道理楼',1.45],
  [513,298,'许爱周科学馆',1.42],[518,267,'总馆旧翼',2.45],
  [520,160,'本部大楼',1.05],[167,199,'逸夫教学楼',1.1],[100,243,'郑裕彤教学楼',1.3],
  [202,228,'智华馆',1.25],[648,197,'冯平山楼',1.1],[654,348,'明华综合大楼',1],
  [715,328,'仪礼堂',1.15],[582,254,'钮鲁诗楼',1.3],[645,240,'梁銶琚楼',1.4],
  [487,389,'研究生堂',1.15],[545,100,'孔庆荧楼',1.35],[722,351,'梅堂',1.55],
  [327,279,'李国贤堂',2.1],[489,102,'包兆龙楼',1.8],[678,172,'徐展堂楼',2.1],
  [540,328,'邵逸夫楼',1.6],[574,330,'黄丽松讲堂',2.6],[603,334,'邵仁枚楼',1.8],
  [478,325,'厉树雄科学馆',2.1],[705,178,'方树泉文娱中心',2.85],[715,205,'太古堂',2.35],
  [741,212,'邓志昂楼',2.5],[657,410,'柏立基学院',1.8],[749,444,'校长寓所',1.9],
  [149,172,'访客中心',1.8],[186,278,'百周年花园',1.7],[261,143,'任白楼',1.8],
  [527,151,'陆佑堂',3.7],[375,249,'黄克竞平台',3.25],[545,381,'Tech Landmark',1.6],
  [485,408,'赛马会楼',2.35],[110,275,'小花园',2],[700,257,'太古桥',2.9],
  [727,251,'庄月明物理楼',1.65],[648,306,'庄月明文娱中心',1.52],[750,281,'庄月明化学楼',2.1]
];
// Draw the actual SVG paths on every zoom. A local file uses an image because
// some browsers block external SVG fragments when launched from the filesystem.
const mapArt=location.protocol==='file:'
  ? '<image width="850" height="500" href="assets/campus.svg"/>'
  : '<use href="assets/campus.svg?v=3#campus"/>';
const mtr='<svg viewBox="0 0 26 26"><circle cx="13" cy="13" r="13" fill="#af2038"/><path stroke="white" stroke-width="2" d="M13 3v20M6 6c0 9 14 5 14 14M20 6c0 9-14 5-14 14"/></svg>';
const pin = (x,y,truth)=>'<div class="marker '+(truth?'true':'')+'" style="left:'+x+'px;top:'+y+'px"><svg viewBox="0 0 32 42"><path d="M16 40C12 34 2 26 2 16a14 14 0 0 1 28 0c0 10-10 18-14 24Z"/><circle cx="16" cy="16" r="5" style="fill:'+(truth?'white':'#163129')+';stroke:none"/></svg></div>';
class CampusMap {
  constructor(root,select,expand) {
    root.innerHTML='<div class="map-view" tabindex="0" aria-label="校园地图，方向键移动标记，加减键缩放"><svg class="paper-map" aria-hidden="true" preserveAspectRatio="none">'+mapArt+'</svg><div class="layer"></div></div>'+
    (expand?'<button class="street-toggle" type="button" aria-pressed="false">'+icon('map')+'大学街详图</button>':'')+
    '<div class="compass">N<svg viewBox="0 0 28 32" stroke="none"><path fill="#da423a" d="M14 1 7 19l7-4 7 4Z"/><path fill="#304641" d="m14 30-7-11 7-4 7 4Z"/></svg></div>'+
    '<div class="map-zoom">'+button('in','放大地图','plus')+button('out','缩小地图','minus')+'</div>'+
    button('map-home','重置地图','focus')+(expand?button('map-expand','展开地图','expand'):'')+
    '<div class="scale"></div><div class="attribution"><a href="https://openmaptiles.org/" target="_blank" rel="noopener">© OpenMapTiles</a> · <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a></div>';
    const get=s=>root.querySelector(s);
    this.root=root;this.view=get('.map-view');this.paper=get('.paper-map');this.layer=get('.layer');
    this.home=get('.map-home');this.scale=get('.scale');this.plus=get('.in');this.minus=get('.out');
    this.select=select;
    this.expand=get('.map-expand');
    this.shortcut=get('.street-toggle');
    if(expand){
      this.expand.onclick=expand;
      this.shortcut.onclick=()=>{
        if(this.street){this.reset();return}
        if(!root.closest('.expanded'))expand();
        this.useStreet(true);
        this.fitStreet();
        this.draw();
      };
    }
    this.plus.onclick=()=>this.zoom(1.55);
    this.minus.onclick=()=>this.zoom(1/1.55);
    this.home.onclick=()=>this.reset();
    gestures(this.view,{
      drag:(dx,dy)=>{this.fitted=false;this.cx-=dx/this.s;this.cy-=dy/this.s;this.draw()},
      zoom:(k,x,y)=>this.zoom(k,x,y),
      tap:(x,y)=>this.put((x-this.tx)/this.s,(y-this.ty)/this.s)
    });
    this.view.onkeydown=e=>{
      const moves={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
      if (e.key==='+'||e.key==='=') this.zoom(1.5);
      else if (e.key==='-') this.zoom(1/1.5);
      else if(moves[e.key]||e.key===' '){
        const [dx,dy]=moves[e.key]||[0,0], step=e.shiftKey?25:5;
        if(this.truth){this.cx+=dx*step;this.cy+=dy*step;this.draw()}
        else this.put((this.pick?.x??this.cx)+dx*step,(this.pick?.y??this.cy)+dy*step,true);
      } else return;
      e.preventDefault();
    };
    this.localize();
    this.obs=new ResizeObserver(()=>{
      if(this.street && this.fitted)this.fitStreet();
      this.draw();
    });
    this.obs.observe(root);this.reset();
  }
  localize(){
    this.view.setAttribute('aria-label',T('校园地图，方向键移动标记，加减键缩放'));
    for(const [el,key] of [[this.home,'重置地图'],[this.plus,'放大地图'],[this.minus,'缩小地图']]){
      el.title=T(key);el.setAttribute('aria-label',T(key));
    }
    if(this.shortcut)this.shortcut.innerHTML=icon('map')+T(this.street?'全校地图':'大学街详图');
  }
  useStreet(on){
    this.street=on;
    this.fitted=on;
    this.root.closest('.panel')?.classList.toggle('street-mode',on);
    if(this.shortcut){
      this.shortcut.setAttribute('aria-pressed',String(on));
      this.shortcut.innerHTML=icon('map')+T(on?'全校地图':'大学街详图');
    }
  }
  fitStreet(){
    const w=this.view.clientWidth,h=this.view.clientHeight;
    if(!w||!h)return;
    this.cx=365;this.cy=249;
    this.z=clamp(Math.min(w/454,h/225)/Math.max(w/W,h/H),1,9);
  }
  reset(){this.useStreet(false);this.cx=W/2;this.cy=H/2;this.z=1;this.draw()}
  put(x,y,follow=false){
    if(this.truth || !this.select) return;
    this.pick={x:clamp(x,0,W),y:clamp(y,0,H)};
    if(follow){this.fitted=false;this.cx=this.pick.x;this.cy=this.pick.y}
    this.draw();this.select(this.pick);
  }
  zoom(k,x=this.w/2,y=this.h/2){
    this.fitted=false;
    const z=clamp(this.z*k,1,9);
    this.cx+=(x-this.w/2)*(1-this.z/z)/this.s;
    this.cy+=(y-this.h/2)*(1-this.z/z)/this.s;
    this.z=z;this.draw();
  }
  draw(){
    const w=this.w=this.view.clientWidth,h=this.h=this.view.clientHeight;
    if(!w||!h)return;
    const s=this.s=Math.max(w/W,h/H)*this.z;
    this.cx=clamp(this.cx,w/2/s,W-w/2/s);
    this.cy=clamp(this.cy,h/2/s,H-h/2/s);
    const a=this.tx=w/2-this.cx*s,b=this.ty=h/2-this.cy*s;
    const px=x=>x*s+a,py=y=>y*s+b;
    this.paper.setAttribute('viewBox',[-a/s,-b/s,w/s,h/s].join(' '));
    this.home.hidden=this.z<1.01;this.plus.disabled=this.z>=9;this.minus.disabled=this.z<=1;
    const scale=[100,50,25,10,5].find(n=>n*s<88)||5;
    this.scale.style.width=scale*s+'px';this.scale.textContent=scale+' m';
    // Labels stay at a readable screen size, independent of map magnification.
    // Reserve space for controls and pins before placing lower priority names.
    const obstacles=[];
    const block=(x,y,rx,ry)=>obstacles.push([x-rx,y-ry,x+rx,y+ry]);
    const clear=(x,y,rx,ry)=>obstacles.every(([l,t,r,b])=>
      x+rx<l || y+ry<t || x-rx>r || y-ry>b);
    const small=w<460;
    block(23,27,21,28);
    if(this.shortcut&&!this.truth)block(w/2,25,57,21);
    block(w-24,24,this.home.hidden?24:70,26);
    block(window.matchMedia('(max-width:460px), (max-height:510px) and (orientation:landscape)').matches?22:w-28,h-64,27,43);
    for(const point of [this.truth,this.pick])if(point)block(px(point.x),py(point.y)-18,16,21);
    let mark='';
    const add=(x,y,name,type,angle=0)=>{
      name=T(name);
      const stop=type==='stop', station=type==='station';
      const l=Math.round(px(x))+(station?11:0);
      const t=Math.round(py(y))-(type==='walkway'?23:0);

      const size=type==='district'?(small?14:16):small?13:14;
      const rx=stop?11:station?21:Math.ceil(name.length*size*(lang==='en'?.30:.50))+2;
      const ry=stop?11:10+Math.abs(Math.sin(angle*Math.PI/180))*rx;
      if(l<rx-2||t<ry||l>w-rx+2||t>h-ry-4||!clear(l,t,rx,ry))return;
      block(l,t,rx,ry);
      if(station)name=mtr+name;
      mark+='<div class="map-label '+type+'" style="left:'+l+'px;top:'+t+'px;transform:translate(-50%,-50%) rotate('+angle+'deg)">'+name+'</div>';
    };
    if(this.street){
      [[241.4,247.9],[407.5,257.1],[497.2,278.2]].forEach(([x,y],i)=>add(x,y,String(i+1),'stop'));
    }
    for (const [x,y,name,type,min=0,angle=0] of labels){
      if(s<min)continue;
      if(type==='detail'&&this.street&&s<2.15)continue;
      if(type==='road'&&this.street&&name==='大学道'&&s<1.6)continue;
      if(type==='district' && (this.street||s>1.12||(this.truth&&s>.85)))continue;
      if(type==='walkway' && s<.59)continue;
      add(x,y,name,type,angle);
    }
    if(this.street && s<1.4){
      add(374,Math.max(280,257+23/s),'黄克竞楼','building');
      add(275,Math.max(270,248+23/s),'周亦卿楼','building');
      add(183,251,'赛马会教学楼','building');
      add(317,294,'大学道','road',5);
    }
    for (const [x,y,name,min] of landmarks){
      if(s<min && !(this.street&&min<=1.1))continue;
      if(this.truth&&name===this.truth.name)continue;
      if(this.street&&s<1.4&&['黄克竞楼','周亦卿楼','赛马会教学楼'].includes(name))continue;
      add(x,y,name,'building');
    }
    if(this.truth&&this.pick){
      const x=px(this.pick.x),y=py(this.pick.y),dx=px(this.truth.x)-x,dy=py(this.truth.y)-y;
      mark+='<div class="connector" style="left:'+x+'px;top:'+y+'px;width:'+Math.hypot(dx,dy)+'px;transform:rotate('+Math.atan2(dy,dx)+'rad)"></div>';
    }
    if(this.pick) mark+=pin(px(this.pick.x),py(this.pick.y),false);
    if(this.truth) mark+=pin(px(this.truth.x),py(this.truth.y),true);
    this.layer.innerHTML=mark;
  }
}
