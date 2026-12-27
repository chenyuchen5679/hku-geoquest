'use strict';
const photo=$('#photo'), box=$('#photobox'), panel=$('#panel'), modal=$('#modal'), content=$('#content');
const guess=$('#guess'), clue=$('#clue'), result=$('#result');
const url=p=>'assets/photos/'+p.id+'.jpg';
const picture=p=>p.album?'<span class="album-img">'+icon('photo')+' 港大相册 ↗</span>':'<img loading="lazy" src="'+url(p)+'" alt="'+p.name+'">';
const note=p=>'<div class="note"><h3>'+icon('map')+'认路小贴士</h3>'+p.tip+(p.menu?' · '+link(p.menu,'餐厅资料'):'')+'</div>';
const link=(url,title)=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+title+'</a>';
const credit=p=>p.album?link(p.album,'香港大学物业处 · 校方实景相册 ↗'):link(p.credit.source,p.credit.title)+' · '+p.credit.author+' · '+link(p.credit.licenseUrl,p.credit.license);
const storageKey='hku-geoquest-seen-v1';
let seen=new Set();
try{seen=new Set(JSON.parse(localStorage.getItem(storageKey)||'[]'))}catch{}
let screen='home',kind='campus',pool=PLACES;
const isFood=()=>kind==='food';
function screenTo(next){
  closeDialog();
  if(next!=='quiz'){expanded=false;map.truth=null;map.pick=null;$('.scene').inert=false;}
  if(screen==='tour' && next!=='tour')CampusTour.stop();
  screen=next;document.body.dataset.screen=next;
  $('#lobby').hidden=next!=='home';$('#board').hidden=next!=='quiz';
  $('#tour').hidden=next!=='tour';$('.status').hidden=next!=='quiz';
  $('#returnHome').hidden=next==='home';$('header').inert=false;
}
function home(){
  screenTo('home');
  $('#progress').textContent='已探索　'+[...PLACES,...ALBUMS].filter(p=>seen.has(p.id)).length+' / '+(PLACES.length+ALBUMS.length)+' 个地点　·　'+FOOD.filter(p=>seen.has(p.id)).length+' / '+FOOD.length+' 家店';
}
function remember(p){
  seen.add(p.id);
  try{localStorage.setItem(storageKey,JSON.stringify([...seen]))}catch{}
}
function tour(p){
  screenTo('tour');
  CampusTour.start(p,q=>{remember(q);details(q,closeDialog)});
}
$('#brand').onclick=$('#returnHome').onclick=home;
$('#tourMode').onclick=()=>tour();
$('#campusMode').onclick=()=>{kind='campus';pool=PLACES;start(PLACES.some(p=>seen.has(p.id))?null:PLACES.slice(0,5))};
const groups=['全部','餐厅','咖啡饮品','轻食','自助','限定'];
function foodMenu(){
  const playable=FOOD.filter(p=>!p.restricted);
  show('美食图寻','<p class="muted">本部和百周年校园的 20 个餐饮点，会所内两家餐厅分开出题。选一组，猜照片对应的店在哪栋楼。</p><div class="choose">'+
    groups.map((g,i)=>{
      const set=i?FOOD.filter(p=>p.group===g):playable;
      const cover=FOOD.find(p=>p.id==='food-'+['cym','oori','tai','subway','nook','ming'][i]);
      return '<button data-group="'+i+'">'+'<img alt="" src="'+url(cover)+'"><span>'+(i?g:'随机挑战')+'<small>'+set.length+' 家 · 每局 '+Math.min(set.length,5)+' 题</small></span>'+icon('arrow')+'</button>'
    }).join('')+'</div><p class="footnote">标有「示意」的是同类菜品照片，结合店铺线索判断。「限定」收录有入场条件的餐厅，随机挑战不抽取这组。</p><button class="jump" id="showFood">'+icon('book')+'查看全部餐饮点</button>');
  content.querySelectorAll('[data-group]').forEach(b=>b.onclick=()=>{
    kind='food';pool=b.dataset.group==='0'?playable:FOOD.filter(p=>p.group===groups[b.dataset.group]);start();
  });
  $('#showFood').onclick=()=>atlas(true);
}
$('#foodMode').onclick=foodMenu;
let deck=[],history=[],current,expanded=false,detailMap=null;
const map=new CampusMap($('#map'),updateGuess,toggleMap);
const sum=()=>history.reduce((n,r)=>n+r.score,0);
function shuffle(arr){
  for(let i=arr.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}
  return arr;
}
function start(list){
  screenTo('quiz');
  if(!list){
    const previous=new Set(deck);
    const choices=shuffle([...pool]).sort((a,b)=>rank(a)-rank(b));
    // Different venues can share the same podium. Spread a round across buildings first.
    list=[];const rest=[];
    for(const p of choices){
      if(isFood() && list.some(other=>other.site===p.site))rest.push(p);
      else list.push(p);
    }
    list=list.concat(rest).slice(0,5);
    function rank(p){return Number(seen.has(p.id))+Number(previous.has(p))*2}
  }
  deck=list;history=[];play();
}
function openAlbums(){
  kind='campus';pool=ALBUMS;start(shuffle([...ALBUMS]));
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
  const album=!!current.album;
  $('#albumTask').hidden=!album;
  $('.photo-tools').hidden=$('#credit').hidden=box.hidden=album;
  if(album){
    $('#albumTask a').href=current.album;
    $('#albumTask small').textContent='港大物业处 · 校方相册 '+(n+1)+' / '+deck.length;
    $('#albumTask p').textContent=current.hint;
  }
  $('#hint').hidden=album;
  photo.hidden=true;
  $('#ask').textContent=isFood()?'这家店在':'这是港大的';
  $('#dish').hidden=!isFood();
  $('#dish').textContent=current.dish?(current.real?'校内实拍':'菜品示意')+'　'+current.dish:'';
  photo.alt=isFood()?'根据菜品与线索在地图上找出餐饮点':'在地图上找出图中的地标';
  $('.scene').setAttribute('aria-label',isFood()?'美食图寻':'校园图寻');
  if(!album){
    photo.style.objectPosition=current.focus;
    photo.src=url(current);if(photo.complete)photo.hidden=false;resetPhoto();
    $('#credit span').textContent=current.credit.author;
  }
  showHint(false);updateGuess();map.expand.hidden=false;setExpandIcon();map.reset();
  if(deck[n+1]&&!deck[n+1].album)new Image().src=url(deck[n+1]);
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
  remember(current);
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
  result.insertAdjacentHTML('beforeend','<button class="exit-review" id="exitReview">返回首页</button>');
  $('#exitReview').onclick=home;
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
  if(!current||current.album)return;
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
photo.onload=()=>{photo.hidden=false;resetPhoto()};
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
$('#full').onclick=$('#credit').onclick=()=>show(isFood()?(current.real?'校内实拍':'同类菜品示意'):'校园实景','<img src="'+url(current)+'" alt="完整照片"><p>'+credit(current)+'</p>','lightbox');
$('#help').onclick=()=>{
  show('怎么玩？',[
    ['photo','校园图寻','观察建筑、路牌和周围环境。拖动、缩放或打开完整照片。'],
    ['bowl','美食图寻','结合菜品照片和店铺线索，标出餐厅所在的楼或平台。同楼店铺共用建筑参考点，揭晓时会告诉你楼层。'],
    ['3d','3D 漫游','拖动转向，用方向按钮或 WASD 移动。滚轮、双指或 Q / E 调整高度。点地标看实景，左上角可直接跳转。楼高和外观为示意。'],
    ['pin','标出图中的地标','在地图上点选地标所在的位置，可以反复修改。用双指或滚轮缩放，点「大学街详图」查看沿线楼层和天桥。'],
    ['cup','越接近，得分越高','每局最多 5 题，每题最高 1,000 分。误差在 25 米内得满分。提示不扣分，答完可查看认路小贴士。']
  ].map(([i,t,p])=>'<div class="help-step">'+icon(i)+'<div><h3>'+t+'</h3><p>'+p+'</p></div></div>').join('')+
    '<p class="footnote">键盘操作　H 查看提示，聚焦地图后用方向键移动标记，Enter 提交，Esc 收起地图。</p>'+
    '<p class="footnote">非官方新生游戏，覆盖港大本部和百周年校园。距离是到地标参考点的直线估算。部分实景为旧照，出行请参考现场路牌和'+link('https://www.maps.hku.hk/','港大校园地图')+'。地图数据来自 '+link('https://openfreemap.org/','OpenFreeMap')+'，照片授权见地点图鉴。</p>'+
    '<button class="action" id="got">知道了</button>');
  $('#got').onclick=closeDialog;
};
function atlas(food=screen==='quiz' && isFood(),term='',scroll=0){
  const set=food?FOOD:[...PLACES,...ALBUMS];
  show('地点图鉴','<div id="atlasControls"><button id="listCampus" aria-pressed="'+!food+'">校园 '+(PLACES.length+ALBUMS.length)+'</button><button id="listFood" aria-pressed="'+food+'">美食 '+FOOD.length+'</button><input type="search" id="search" aria-label="搜索图鉴" placeholder="搜索中英文名、楼名或简称"></div><p class="muted" id="count"></p><div class="shelf"></div>','gallery');
  $('#listCampus').onclick=()=>atlas(false);$('#listFood').onclick=()=>atlas(true);
  if(!food){
    $('#count').insertAdjacentHTML('afterend','<div class="extra"><span>其中 4 处建筑使用校方实景相册</span><button id="albumStart">联网练习 ↗</button></div>');
    $('#albumStart').onclick=openAlbums;
  }
  const input=$('#search');input.value=term;
  input.oninput=()=>{
    const term=input.value.trim().toLowerCase();
    const list=set.filter(p=>[p.name,p.en,p.abbr,p.dish,p.group,p.site].join(' ').toLowerCase().includes(term));
    $('#count').textContent=term?'找到 '+list.length+' 项':'已探索 '+set.filter(p=>seen.has(p.id)).length+' / '+set.length+'　·　点开查看位置和路线';
    $('.shelf').innerHTML=list.map(p=>'<button class="tile">'+picture(p)+(seen.has(p.id)?'<b class="seen" aria-label="已探索">'+icon('check')+'</b>':'')+p.name+'<span>'+p.en+'</span></button>').join('');
    content.querySelectorAll('.tile').forEach((btn,i)=>btn.onclick=()=>{
      const pos=modal.scrollTop;details(list[i],()=>atlas(food,term,pos))
    })
  };
  input.oninput();modal.scrollTop=scroll;
}
$('#atlas').onclick=()=>atlas();
function details(p,back,r){
  const fromWorld=back===closeDialog;
  const media=p.album?'<a class="album-link" href="'+p.album+'" target="_blank" rel="noopener noreferrer">'+picture(p)+'</a>':picture(p);
  show(p.name,'<div class="en">'+p.en+(p.abbr?' · '+p.abbr:'')+'</div><div class="preview"><div>'+media+'</div><div id="previewMap" class="map"></div></div>'+
   (r?'<p>黄色标记是你的猜测，距地标约 '+r.distance+' 米。</p>':'')+note(p)+'<p class="small-credit">'+(p.menu?(p.real?'校内实拍':'同类菜品示意'):'照片')+'　'+credit(p)+'</p><div class="actions"><button id="back" class="secondary">'+(r?'返回成绩':fromWorld?'继续漫游':'返回图鉴')+'</button><button class="action" id="again">'+(r?'再练这个地点':screen==='quiz'?'继续游戏':fromWorld?'查看图鉴':'在 3D 里看')+'</button></div>','wide');
  detailMap=new CampusMap($('#previewMap'));detailMap.truth=p;detailMap.pick=r?.pick;detailMap.reset();
  $('#back').onclick=back;$('#again').onclick=()=>r?start([p]):screen==='quiz'?closeDialog():fromWorld?atlas(false):tour(p);
}
function summary(){
  const mistakes=history.filter(r=>r.distance>60).map(r=>r.place);
  const perfect=history.filter(r=>r.distance<=25).length;
  show('本局成绩','<div class="tally"><strong>'+sum()+'</strong> / '+(deck.length*1000)+' 分<p>精准命中 '+perfect+' 题　·　平均相距 '+Math.round(history.reduce((n,r)=>n+r.distance,0)/deck.length)+' 米</p></div>'+
    history.map(r=>'<button class="line-button">'+picture(r.place)+'<strong>'+r.place.name+'</strong><span>'+r.distance+' 米</span><b>+'+r.score+'</b></button>').join('')+
    '<p class="footnote">点开任一题回看位置。'+(mistakes.length?'可重练相距超过 60 米的地点。':'所有地点都在 60 米内！')+'</p>'+
    '<div class="actions"><button class="secondary" id="retry">'+(mistakes.length?'重练 '+mistakes.length+' 题':'重玩本局')+'</button><button class="action" id="newGame">'+icon('refresh')+'新一局</button></div><button id="goLobby" class="exit-review">返回首页</button>');
  $('#goLobby').onclick=home;
  content.querySelectorAll('.line-button').forEach((b,i)=>b.onclick=()=>details(history[i].place,summary,history[i]));
  $('#retry').onclick=()=>start(mistakes.length?mistakes:deck);
  $('#newGame').onclick=()=>start();
}
document.addEventListener('keydown',e=>{
  if(screen!=='quiz'||modal.open||e.altKey||e.ctrlKey||e.metaKey||e.repeat)return;
  if(e.key==='Escape'&&expanded)toggleMap();
  if(!current.album&&!expanded&&!map.truth&&e.key.toLowerCase()==='h')showHint(clue.hidden);
  if(e.key==='Enter'&&map.pick&&!map.truth&&e.target.tagName!=='BUTTON'){e.preventDefault();reveal()}
});
home();
