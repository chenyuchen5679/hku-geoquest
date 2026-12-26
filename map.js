'use strict';
const W = 850, H = 500;
const icon = name => '<svg aria-hidden="true"><use href="#i-'+name+'"/></svg>';
const clamp = (x,a,b) => Math.min(Math.max(x,a),b);
const $ = s => document.querySelector(s);
function button(id,label,symbol) {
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
const labels=[
  [161,243,'百周年校园','district'],[581,232,'本部校园','district'],
  [304,258,'大学街','road',9],[534,427,'大学道','road',6],[720,133,'般咸道','road',-12],
  [292,157,'薄扶林道','road',22],[192,111,'C1','station'],[408,243,'A2','station'],
  [625,179,'东闸','gate'],[170,156,'百周年闸','gate'],[555,240,'中山广场','detail'],
  [198,223,'CPD','detail'],[580,299,'荷花池','detail'],[710,306,'月明泉','detail'],
  [400,222,'A1','station-detail']
];
const mtr='<svg viewBox="0 0 26 26"><circle cx="13" cy="13" r="13" fill="#af2038"/><path stroke="white" stroke-width="2" d="M13 3v20M6 6c0 9 14 5 14 14M20 6c0 9-14 5-14 14"/></svg>';
const pin = (x,y,truth)=>'<div class="marker '+(truth?'true':'')+'" style="left:'+x+'px;top:'+y+'px"><svg viewBox="0 0 32 42"><path d="M16 40C12 34 2 26 2 16a14 14 0 0 1 28 0c0 10-10 18-14 24Z"/><circle cx="16" cy="16" r="5" style="fill:'+(truth?'white':'#163129')+';stroke:none"/></svg></div>';
class CampusMap {
  constructor(root,select,expand) {
    root.innerHTML='<div class="map-view" tabindex="0" aria-label="校园地图，方向键移动标记，加减键缩放"><div class="paper-map"></div><div class="layer"></div></div>'+
    '<div class="compass">N<svg viewBox="0 0 28 32" stroke="none"><path fill="#da423a" d="M14 1 7 19l7-4 7 4Z"/><path fill="#304641" d="m14 30-7-11 7-4 7 4Z"/></svg></div>'+
    '<div class="map-zoom">'+button('in','放大地图','plus')+button('out','缩小地图','minus')+'</div>'+
    button('map-home','重置地图','focus')+(expand?button('map-expand','展开地图','expand'):'')+
    '<div class="scale"></div><div class="attribution"><a href="https://openmaptiles.org/" target="_blank" rel="noopener">© OpenMapTiles</a> · <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a></div>';
    const get=s=>root.querySelector(s);
    this.root=root;this.view=get('.map-view');this.paper=get('.paper-map');this.layer=get('.layer');
    this.home=get('.map-home');this.scale=get('.scale');this.plus=get('.in');this.minus=get('.out');
    this.select=select;
    this.expand=get('.map-expand');
    if(expand) this.expand.onclick=expand;
    this.plus.onclick=()=>this.zoom(1.55);
    this.minus.onclick=()=>this.zoom(1/1.55);
    this.home.onclick=()=>this.reset();
    gestures(this.view,{
      drag:(dx,dy)=>{this.cx-=dx/this.s;this.cy-=dy/this.s;this.draw()},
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
    this.obs=new ResizeObserver(()=>this.draw());this.obs.observe(root);this.reset();
  }
  reset(){this.cx=W/2;this.cy=H/2;this.z=1;this.draw()}
  put(x,y,follow=false){
    if(this.truth || !this.select) return;
    this.pick={x:clamp(x,0,W),y:clamp(y,0,H)};
    if(follow){this.cx=this.pick.x;this.cy=this.pick.y}
    this.draw();this.select(this.pick);
  }
  zoom(k,x=this.w/2,y=this.h/2){
    const z=clamp(this.z*k,1,6);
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
    Object.assign(this.paper.style,{width:W*s+'px',height:H*s+'px',transform:'translate('+a+'px,'+b+'px)'});
    this.home.hidden=this.z<1.01;this.plus.disabled=this.z>=6;this.minus.disabled=this.z<=1;
    const scale=[100,50,25,10,5].find(n=>n*s<88)||5;
    this.scale.style.width=scale*s+'px';this.scale.textContent=scale+' m';
    let mark='';
    for (let [x,y,name,type,angle=0] of labels) {

      if (type==='district' && (s>1.1 || (this.truth && s>=.78)))continue;
      if(type==='gate' && s<.68 || type==='detail'&&s<=1.1 || type==='station-detail'&&s<1.65)continue;
      if(type==='station-detail')type='station';
      if(s<.37 && name==='大学街')continue;
      if (type==='station') name=mtr+name;
      const l=px(x),t=py(y);
      if(this.truth&&Math.hypot(l-px(this.truth.x),t-py(this.truth.y))<36)continue;
      mark+='<div class="map-label '+type+'" style="left:'+l+'px;top:'+t+'px;transform:translate(-50%,-50%) rotate('+angle+'deg)">'+name+'</div>';
    }
    if(this.truth && s>=.78){
      const refs=[[525,167,'本部大楼'],[190,263,'智华馆'],[518,219,'总馆'],[643,202,'冯平山楼'],[389,295,'黄克竞楼'],[634,353,'明华综合大楼'],[748,328,'仪礼堂']];
      for(const [x,y,name] of refs){
        if(Math.hypot(x-this.truth.x,y-this.truth.y)<36 || (this.pick && Math.hypot(x-this.pick.x,y-this.pick.y)<36))continue;
        mark+='<div class="map-label" style="left:'+px(x)+'px;top:'+py(y)+'px">'+name+'</div>';
      }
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
