'use strict';
const photo=$('#photo'), box=$('#photobox'), panel=$('#panel'), modal=$('#modal'), content=$('#content');
const guess=$('#guess'), clue=$('#clue'), result=$('#result');
const url=p=>'assets/photos/'+p.id+'.jpg';
const picture=p=>'<img loading="lazy" src="'+url(p)+'" alt="'+p.name+'">';
const note=p=>'<div class="note"><h3>'+icon('map')+'认路小贴士</h3>'+p.tip+'</div>';
const link=(url,title)=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+title+'</a>';
const credit=p=>link(p.credit.source,p.credit.title)+' · '+p.credit.author+' · '+link(p.credit.licenseUrl,p.credit.license);
const storageKey='hku-geoquest-seen-v1';
let seen=new Set();
try{seen=new Set(JSON.parse(localStorage.getItem(storageKey)||'[]'))}catch{}
let deck=[],history=[],current,expanded=false,detailMap=null;
const map=new CampusMap($('#map'),updateGuess,toggleMap);
const sum=()=>history.reduce((n,r)=>n+r.score,0);
function shuffle(arr){
  for(let i=arr.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}
  return arr;
}
function start(list){
  closeDialog();
  if(!list){
    const previous=new Set(deck);
    list=shuffle([...PLACES]).sort((a,b)=>rank(a)-rank(b)).slice(0,5);
    function rank(p){return Number(seen.has(p.id))+Number(previous.has(p))*2}
  }
  deck=list;history=[];play();
}
function play(){
  const n=history.length;
  current=deck[n];map.pick=null;map.truth=null;
  panel.className='panel';result.hidden=true;result.innerHTML='';
  $('.legend').hidden=true;$('#backdrop').hidden=true;guess.hidden=false;
  $('.scene').inert=false;$('header').inert=false;expanded=false;
  $('#round').innerHTML=(n+1)+' <span>/ '+deck.length+'</span>';
  $('#bars').innerHTML=deck.map((_,i)=>'<b class="'+(i<=n?'on':'')+'"></b>').join('');
  $('#total').textContent=sum();
  photo.style.objectPosition=current.focus;
  photo.src=url(current);resetPhoto();
  $('#credit span').textContent=current.credit.author;
  showHint(false);updateGuess();map.expand.hidden=false;setExpandIcon();map.reset();
  if(deck[n+1])new Image().src=url(deck[n+1]);
}
function showHint(visible){
  clue.hidden=!visible;clue.innerHTML='<strong>线索</strong>'+current.hint;
  $('#hint span').textContent=visible?'收起提示':'给我提示';
  $('#hint').setAttribute('aria-expanded',String(visible));
}
function updateGuess(){
  guess.classList.toggle('ready',!!map.pick);
  guess.innerHTML=map.pick?icon('check')+'提交猜测':icon('pin')+(expanded?'请在地图上选点':'点击地图标记位置');
  guess.disabled=expanded&&!map.pick;
}
function setExpandIcon(){
  const title=expanded?'收起地图':'展开地图';
  map.expand.title=title;map.expand.setAttribute('aria-label',title);
  map.expand.innerHTML=icon(expanded?'close':'expand');
}
function toggleMap(){
  if(map.truth)return;
  expanded=!expanded;panel.classList.toggle('expanded',expanded);
  $('#backdrop').hidden=!expanded;$('.scene').inert=expanded;$('header').inert=expanded;
  if(!expanded && map.street)map.reset();
  setExpandIcon();updateGuess();map.draw();
  if(expanded)map.view.focus({preventScroll:true});
  else map.expand.focus({preventScroll:true});
}
function reveal(){
  if(!map.pick||map.truth)return;
  if(expanded)toggleMap();
  const distance=Math.round(Math.hypot(map.pick.x-current.x,map.pick.y-current.y));
  const points=score(distance);
  history.push({place:current,pick:map.pick,distance,score:points});
  seen.add(current.id);
  try{localStorage.setItem(storageKey,JSON.stringify([...seen]))}catch{}
  $('#total').textContent=sum();
  panel.className='panel reveal';$('#backdrop').hidden=false;
  $('.scene').inert=true;$('header').inert=true;
  map.expand.hidden=true;guess.hidden=true;$('.legend').hidden=false;
  map.truth=current;
  const verdict=distance<=25?'精准命中！':distance<=60?'就在附近！':distance<=125?'快找到了':'记住这个位置';
  result.innerHTML='<div class="row award">'+verdict+'<strong>'+icon('cup')+'+'+points+'</strong></div>'+
    '<h2>'+current.name+'</h2><div class="en">'+current.en+'</div>'+
    '<p class="distance">相距约 <strong>'+distance+'</strong> 米</p>'+note(current)+
    '<button class="action" id="next">'+(history.length===deck.length?'查看成绩':'下一题')+'</button>';
  result.hidden=false;
  map.reset();panel.scrollTop=0;
  $('#next').onclick=()=>history.length===deck.length?summary():play();
  $('#next').focus({preventScroll:true});
}
guess.onclick=()=>map.pick?reveal():toggleMap();
$('#backdrop').onclick=()=>{if(expanded)toggleMap()};
$('#hint').onclick=()=>showHint(clue.hidden);

// Image magnification is independent of the map. Pan across the full, uncropped photo.
let zoom=1,dx=0,dy=0;
function renderPhoto(){
  const w=box.clientWidth,h=box.clientHeight;
  if(!w||!h||!photo.naturalWidth)return;
  const cover=Math.max(w/photo.naturalWidth,h/photo.naturalHeight);
  const iw=photo.naturalWidth*cover,ih=photo.naturalHeight*cover;
  dx=clamp(dx,w-iw*zoom,0);dy=clamp(dy,h-ih*zoom,0);
  photo.style.width=iw+'px';photo.style.height=ih+'px';
  photo.style.transform='translate('+dx+'px,'+dy+'px) scale('+zoom+')';
  $('#photoPlus').disabled=zoom>=4;$('#photoMinus').disabled=zoom<=1;
}
function resetPhoto(){
  zoom=1;
  const w=box.clientWidth,h=box.clientHeight,ratio=photo.naturalWidth/photo.naturalHeight||1;
  const [fx,fy]=current.focus.split(' ').map(v=>parseInt(v)/100);
  dx=Math.min(0,w-h*ratio)*fx;dy=Math.min(0,h-w/ratio)*fy;renderPhoto();
}
function photoZoom(k,x=box.clientWidth/2,y=box.clientHeight/2){
  const z=clamp(zoom*k,1,4),factor=z/zoom;
  dx=x-(x-dx)*factor;dy=y-(y-dy)*factor;zoom=z;
  if(z===1)resetPhoto();else renderPhoto();
}
photo.onload=resetPhoto;
new ResizeObserver(resetPhoto).observe(box);
gestures(box,{drag:(x,y)=>{dx+=x;dy+=y;renderPhoto()},zoom:photoZoom});
$('#photoPlus').onclick=()=>photoZoom(1.5);$('#photoMinus').onclick=()=>photoZoom(1/1.5);
box.ondblclick=e=>photoZoom(zoom > 1 ? 0.2 : 2,e.offsetX,e.offsetY);

function closeDialog(){
  detailMap?.obs.disconnect();detailMap=null;
  modal.close();content.replaceChildren();
}
function show(title,html,kind=''){
  detailMap?.obs.disconnect();detailMap=null;
  modal.className=kind;
  content.innerHTML='<div class="row modal-head"><h2 id="modalTitle">'+title+'</h2>'+button('close','关闭','close')+'</div>'+html;
  content.querySelector('.close').onclick=closeDialog;
  if(!modal.open)modal.showModal();
  modal.scrollTop=0;content.querySelector('.close').focus({preventScroll:true});
}
modal.oncancel=e=>{e.preventDefault();closeDialog()};
modal.onclick=e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDialog()}};
$('#full').onclick=$('#credit').onclick=()=>show('校园实景','<img src="'+url(current)+'" alt="完整校园照片"><p>'+credit(current)+'</p>','lightbox');
$('#help').onclick=()=>{
  show('怎么玩？',[
    ['photo','观察校园实景','看建筑、路牌和周围环境。拖动或缩放照片，也可以打开完整照片。'],
    ['pin','标出图中的地标','在地图上点选地标所在的位置，可以反复修改。用双指或滚轮缩放，点「大学街详图」查看沿线楼层和天桥。'],
    ['cup','越接近，得分越高','每局 5 题，每题最高 1,000 分。误差在 25 米内得满分。提示不扣分，答完可查看认路小贴士。']
  ].map(([i,t,p])=>'<div class="help-step">'+icon(i)+'<div><h3>'+t+'</h3><p>'+p+'</p></div></div>').join('')+
    '<p class="footnote">键盘操作　H 查看提示，聚焦地图后用方向键移动标记，Enter 提交，Esc 收起地图。</p>'+
    '<p class="footnote">非官方新生游戏，覆盖港大本部和百周年校园。距离是到地标参考点的直线估算。部分实景为旧照，出行请参考现场路牌和'+link('https://www.maps.hku.hk/','港大校园地图')+'。地图数据来自 '+link('https://openfreemap.org/','OpenFreeMap')+'，照片授权见地点图鉴。</p>'+
    '<button class="action" id="got">继续游戏</button>');
  $('#got').onclick=closeDialog;
};
function atlas(){
  show('地点图鉴','<p class="muted">已探索 '+PLACES.filter(p=>seen.has(p.id)).length+' / '+PLACES.length+'　·　点开照片查看位置和路线</p><div class="shelf">'+
    PLACES.map(p=>'<button class="tile">'+picture(p)+(seen.has(p.id)?'<b class="seen" aria-label="已探索">'+icon('check')+'</b>':'')+p.name+'<span>'+p.en+'</span></button>').join('')+'</div>','gallery');
  content.querySelectorAll('.tile').forEach((btn,i)=>btn.onclick=()=>details(PLACES[i],atlas));
}
$('#atlas').onclick=atlas;
function details(p,back,r){
  show(p.name,'<div class="en">'+p.en+'</div><div class="preview"><div>'+picture(p)+'</div><div id="previewMap" class="map"></div></div>'+
   (r?'<p>黄色标记是你的猜测，距地标约 '+r.distance+' 米。</p>':'')+note(p)+'<p class="small-credit">照片　'+credit(p)+'</p><div class="actions"><button id="back" class="secondary">'+(r?'返回成绩':'返回图鉴')+'</button><button class="action" id="again">'+(r?'再练这个地点':'继续游戏')+'</button></div>','wide');
  detailMap=new CampusMap($('#previewMap'));detailMap.truth=p;detailMap.pick=r?.pick;detailMap.reset();
  $('#back').onclick=back;$('#again').onclick=()=>r?start([p]):closeDialog();
}
function summary(){
  const mistakes=history.filter(r=>r.distance>60).map(r=>r.place);
  const perfect=history.filter(r=>r.distance<=25).length;
  show('本局成绩','<div class="tally"><strong>'+sum()+'</strong> / '+(deck.length*1000)+' 分<p>精准命中 '+perfect+' 题　·　平均相距 '+Math.round(history.reduce((n,r)=>n+r.distance,0)/deck.length)+' 米</p></div>'+
    history.map(r=>'<button class="line-button">'+picture(r.place)+'<strong>'+r.place.name+'</strong><span>'+r.distance+' 米</span><b>+'+r.score+'</b></button>').join('')+
    '<p class="footnote">点开任一题回看位置。'+(mistakes.length?'可重练相距超过 60 米的地点。':'所有地点都在 60 米内！')+'</p>'+
    '<div class="actions"><button class="secondary" id="retry">'+(mistakes.length?'重练 '+mistakes.length+' 题':'重玩本局')+'</button><button class="action" id="newGame">'+icon('refresh')+'新一局</button></div>');
  content.querySelectorAll('.line-button').forEach((b,i)=>b.onclick=()=>details(history[i].place,summary,history[i]));
  $('#retry').onclick=()=>start(mistakes.length?mistakes:deck);
  $('#newGame').onclick=()=>start();
}
document.addEventListener('keydown',e=>{
  if(modal.open||e.altKey||e.ctrlKey||e.metaKey||e.repeat)return;
  if(e.key==='Escape'&&expanded)toggleMap();
  if(!expanded&&!map.truth&&e.key.toLowerCase()==='h')showHint(clue.hidden);
  if(e.key==='Enter'&&map.pick&&!map.truth&&e.target.tagName!=='BUTTON'){e.preventDefault();reveal()}
});
start(seen.size?null:PLACES.slice(0,5));
