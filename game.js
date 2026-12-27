'use strict';
const photo=$('#photo'),box=$('#photobox'),panel=$('#panel'),modal=$('#modal'),content=$('#content');
const guess=$('#guess'),clue=$('#clue'),result=$('#result');
const hosted=document.body.dataset.hosted==='true';
const url=p=>'assets/photos/'+p.id+'.jpg';
const picture=p=>p.album?'<span class="album-img">'+icon('photo')+L(' 港大相册 ↗',' HKU gallery ↗')+'</span>':'<img loading="lazy" src="'+url(p)+'" alt="'+nameOf(p)+'">';
const link=(url,title)=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+title+'</a>';
const note=p=>'<div class="note"><h3>'+icon('map')+L('认路小贴士','Finding your way')+'</h3>'+tipOf(p)+(p.menu?' · '+link(p.menu,L('餐厅资料','Venue info')):'')+'</div>';
const credit=p=>p.album?link(p.album,L('港大物业处 · 校方相册 ↗','HKU Estates · Photo gallery ↗')):link(p.credit.source,p.credit.title)+' · '+p.credit.author+' · '+link(p.credit.licenseUrl,p.credit.license);
const storageKey='hku-geoquest-seen-v1';
let seen=new Set();
try{seen=new Set(JSON.parse(localStorage.getItem(storageKey)||'[]'))}catch{}
let screen='home',kind='campus',pool=PLACES,deck=[],history=[],current,expanded=false,detailMap=null;
let token=null,turn=0,started=null,stopped=0,busy=false,hints=0,visible=false;
const isFood=()=>kind==='food';
const sum=()=>history.reduce((n,r)=>n+r.score,0);
const timeText=ms=>Math.floor(ms/60000)+':'+String(Math.floor(ms/1000)%60).padStart(2,'0');
const seconds=ms=>(ms/1000).toFixed(1)+L(' 秒','s');
const modeName=mode=>T(mode==='food'?'美食图寻':'校园图寻');
const map=new CampusMap($('#map'),updateGuess,toggleMap);
function screenTo(next){
  if(screen==='walk')CampusWalk.close();
  closeDialog();
  if(next!=='quiz'){expanded=false;map.truth=null;map.pick=null;$('.scene').inert=false;}
  screen=next;document.body.dataset.screen=next;
  $('#lobby').hidden=next!=='home';$('#board').hidden=next!=='quiz';
  $('.status').hidden=next!=='quiz';$('#returnHome').hidden=next==='home';
  $('#ranks').hidden=$('#account').hidden=next!=='home';
  $('#atlas').hidden=!!token;$('header').inert=false;
}
function home(){
  turn++;token=null;started=null;current=null;
  screenTo('home');
  const n=[...PLACES,...ALBUMS].filter(p=>seen.has(p.id)).length+' / '+(PLACES.length+ALBUMS.length);
  const f=FOOD.filter(p=>seen.has(p.id)).length+' / '+FOOD.length;
  $('#progress').textContent=L('已探索　'+n+' 个地点　·　'+f+' 家店',n+' places　·　'+f+' eateries explored');
}
function remember(p){
  seen.add(p.id);
  try{localStorage.setItem(storageKey,JSON.stringify([...seen]))}catch{}
}
$('#brand').onclick=$('#returnHome').onclick=()=>{
  if(token&&!history.at(-1)?.completed){
    show(L('离开排位赛？','Leave ranked play?'),'<p>'+L('本局尚未完成，离开后不会上榜。','Only completed rounds count towards the leaderboard.')+'</p><div class="actions"><button class="secondary" id="leave">'+L('离开','Leave')+'</button><button class="action" id="stay">'+L('继续游戏','Keep playing')+'</button></div>');
    $('#leave').onclick=home;$('#stay').onclick=closeDialog;
  }else home();
};
$('#tourMode').onclick=()=>message(T('3D 漫游'),L('该功能正在开发中','This feature is in development.'));
$('#campusMode').onclick=()=>{kind='campus';pool=PLACES;start(PLACES.some(p=>seen.has(p.id))?null:PLACES.slice(0,5))};
const groups=['全部','餐厅','咖啡饮品','轻食','自助','限定'];
function foodMenu(){
  const playable=FOOD.filter(p=>!p.restricted);
  show(T('美食图寻'),'<p class="muted">'+L('选一组，猜菜品对应的店在哪栋楼。每题可解锁两条提示，每条扣 100 分。','Choose a set and pin the building that serves each dish. Two optional hints cost 100 points each.')+'</p><div class="choose">'+
    groups.map((g,i)=>{
      const set=i?FOOD.filter(p=>p.group===g):playable;
      const cover=FOOD.find(p=>p.id==='food-'+['cym','oori','tai','subway','nook','ming'][i]);
      return '<button data-group="'+i+'"><img alt="" src="'+url(cover)+'"><span>'+(i?T(g):L('随机挑战','Random mix'))+'<small>'+set.length+L(' 家 · 每局 ',' venues · ')+Math.min(set.length,5)+L(' 题',' photos')+'</small></span>'+icon('arrow')+'</button>'
    }).join('')+'</div><p class="footnote">'+L('「示意」指同类菜品的照片。「限定」收录有入场条件的餐厅，随机挑战不抽取这组。','Sample images illustrate the dish. Restricted venues are excluded from the random mix.')+'</p><button class="jump" id="showFood">'+icon('book')+L('查看全部餐饮点','Browse all eateries')+'</button>');
  content.querySelectorAll('[data-group]').forEach(b=>b.onclick=()=>{
    kind='food';pool=b.dataset.group==='0'?playable:FOOD.filter(p=>p.group===groups[b.dataset.group]);start();
  });
  $('#showFood').onclick=()=>atlas(true);
}
$('#foodMode').onclick=foodMenu;
function shuffle(arr){
  for(let i=arr.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}
  return arr;
}
function start(list,session=null){
  token=session;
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
  const id=++turn;
  current=deck[n];map.pick=null;map.truth=null;
  started=null;stopped=0;busy=false;hints=0;visible=false;
  panel.className='panel';result.hidden=true;result.innerHTML='';
  $('.legend').hidden=true;$('#backdrop').hidden=true;guess.hidden=false;
  $('.scene').inert=false;$('header').inert=false;expanded=false;
  $('#round').innerHTML=(n+1)+' <span>/ '+deck.length+'</span>';
  $('#bars').innerHTML=deck.map((_,i)=>'<b class="'+(i<=n?'on':'')+'"></b>').join('');
  $('#total').textContent=sum();
  const album=!!current.album;
  $('#albumTask').hidden=!album;
  $('.photo-tools').hidden=box.hidden=album;$('#credit').hidden=album;
  if(album)$('#albumTask a').href=current.album;
  $('#hint').hidden=album;photo.hidden=true;
  map.expand.hidden=false;questionLabels();map.reset();
  const ready=async()=>{
    if(id!==turn)return;
    try{
      const state=token?await api('ready',{token,index:n}):{elapsed:0};
      if(id!==turn)return;
      if(!album){photo.hidden=false;resetPhoto()}
      started=performance.now()-state.elapsed;tick();showHints();updateGuess();
    }catch(e){if(id===turn)networkError(e,ready)}
  };
  if(album)ready();
  else{
    photo.style.objectPosition=current.focus;
    photo.onload=ready;
    photo.onerror=()=>{if(id===turn)networkError('photo',()=>{photo.src=url(current)})};
    photo.src=url(current);
    $('#credit span').textContent=current.credit.author;
  }
  if(deck[n+1]&&!deck[n+1].album)new Image().src=url(deck[n+1]);
}
function questionLabels(){
  $('#matchType').textContent=token?L('排位赛','Ranked'):L('练习','Practice');
  if(current.album){
    $('#albumTask small').textContent=L('港大物业处 · 校方相册 ','HKU Estates · Gallery ')+(history.length+1)+' / '+deck.length;
    $('#albumTask p').textContent=hintOf(current);
  }
  $('#ask').textContent=isFood()?L('这家店在','Where is this '):L('这是港大的','Where is ');
  $('#what').textContent=isFood()?L('哪里','eatery'):L('哪里','this');
  $('#punct').textContent=L('？','?');
  $('#dish').hidden=!isFood();
  $('#dish').textContent=current.dish?(current.real?L('校内实拍','On campus'):L('菜品示意','Sample'))+'  ·  '+dishOf(current):'';
  photo.alt=isFood()?L('根据菜品在地图上找出餐饮点','Find the eatery on the map'):L('在地图上找出图中的地标','Find this landmark on the map');
  $('.scene').setAttribute('aria-label',modeName(kind));
  showHints();updateGuess();setExpandIcon();tick();
}
const elapsed=()=>started===null?stopped:Math.max(0,Math.floor(performance.now()-started));
function tick(){
  const ms=elapsed();
  $('#timer').textContent=timeText(ms);
  const cost=grade(current,current,ms,hints).timeCost;
  $('.clock').title=L('时间扣分 ','Time penalty ')+cost;
}
setInterval(()=>{if(started!==null)tick()},250);
function area(p){
  if(p.x<244)return T('百周年校园');
  if(p.x<464)return L('本部校园西侧','West side of Main Campus');
  if(p.x<625)return L('本部校园中段','Central Main Campus');
  return L('本部校园东侧','East side of Main Campus');
}
function showHints(){
  clue.hidden=!visible;
  clue.textContent='';
  if(visible)clue.innerHTML='<strong>'+area(current)+'</strong>'+(hints===2?'<br>'+hintOf(current):'');
  $('#hint span').textContent=!hints?L('提示 −100','Hint −100'):visible?L('收起','Hide'):L('查看提示','View hints');
  $('#hint').disabled=$('#more').disabled=busy||started===null;
  $('#hint').setAttribute('aria-expanded',String(visible));
  $('#more').hidden=hints!==1||!visible;
  $('#more').textContent=L('更多提示 −100','More −100');
}
async function useHint(more=false){
  if(current.album||busy||started===null||map.truth)return;
  if(hints&&!more){visible=!visible;showHints();return}
  if(hints>=2)return;
  const id=turn;
  try{
    busy=true;showHints();updateGuess();
    const level=hints+1;
    const res=token?await api('hint',{token,index:history.length,level}):{hints:level};
    if(id!==turn)return;
    hints=res.hints;visible=true;
  }catch(e){if(id===turn)networkError(e,()=>useHint(more))}
  finally{if(id===turn){busy=false;showHints();updateGuess()}}
}
$('#hint').onclick=()=>useHint();
$('#more').onclick=()=>useHint(true);
function updateGuess(){
  guess.classList.toggle('ready',!!map.pick);
  guess.innerHTML=busy?L('正在提交…','Sending…'):started===null?L('正在加载…','Loading…'):map.pick?icon('check')+L('提交猜测','Confirm guess'):icon('pin')+(expanded?L('请在地图上选点','Drop a pin'):L('点击地图标记位置','Tap the map to place a pin'));
  guess.disabled=busy||started===null||(expanded&&!map.pick);
}
function setExpandIcon(){
  const title=T(expanded?'收起地图':'展开地图');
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
async function reveal(){
  if(!map.pick||map.truth||busy||started===null)return;
  const id=turn,pick={...map.pick},before=started;
  stopped=elapsed();started=null;busy=true;tick();showHints();updateGuess();
  if(expanded)toggleMap();
  let r;
  try{
    r=token?await api('answer',{token,index:history.length,x:pick.x,y:pick.y}):grade(current,pick,stopped,hints);
  }catch(e){
    if(id===turn){started=before;busy=false;showHints();updateGuess();networkError(e,reveal)}
    return;
  }
  if(id!==turn)return;
  busy=false;stopped=r.elapsed;tick();
  history.push({place:current,pick,...r});remember(current);
  $('#total').textContent=sum();
  panel.className='panel reveal';$('#backdrop').hidden=false;
  $('.scene').inert=true;$('header').inert=true;
  map.expand.hidden=true;guess.hidden=true;$('.legend').hidden=false;
  map.pick=pick;map.truth=current;
  const verdict=r.distance<=25?L('精准命中！','Spot on!'):r.distance<=60?L('就在附近！','So close!'):r.distance<=125?L('快找到了','Almost there'):L('记住这个位置','One to remember');
  result.innerHTML='<div class="row award">'+verdict+'<strong>'+icon('cup')+'+'+r.score+'</strong></div>'+
    '<h2>'+nameOf(current)+'</h2><div class="en">'+subOf(current)+'</div>'+
    '<p class="distance">'+L('相距约 ','Distance ')+r.distance+L(' 米',' m')+' · '+seconds(r.elapsed)+'</p>'+
    '<div class="bill">'+L('距离分 ','Accuracy ')+r.base+'　'+L('时间','Time')+' −'+r.timeCost+'　'+L('提示','Hints')+' −'+r.hintCost+'</div>'+note(current)+
    (current.album?'':'<details class="credits"><summary>'+T('照片来源与许可')+'</summary>'+credit(current)+'</details>')+
    '<button class="action" id="next">'+(history.length===deck.length?L('查看成绩','See results'):L('下一题','Next photo'))+'</button>'+
    '<button class="exit-review" id="exitReview">'+L('返回首页','Home')+'</button>';
  $('#exitReview').onclick=$('#brand').onclick;
  result.hidden=false;map.reset();panel.scrollTop=0;
  $('#next').onclick=()=>history.length===deck.length?summary():play();
  $('#next').focus({preventScroll:true});
}
guess.onclick=()=>map.pick?reveal():toggleMap();
$('#backdrop').onclick=()=>{if(expanded)toggleMap()};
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
function message(title,text){
  show(title,'<p>'+text+'</p><button class="action" id="got">'+L('知道了','Got it')+'</button>');
  $('#got').onclick=closeDialog;
}
$('#full').onclick=$('#credit').onclick=()=>{
  if(started===null)return;
  show(isFood()?(current.real?L('校内实拍','On campus'):L('同类菜品示意','Sample dish')):L('校园实景','Campus photo'),'<img src="'+url(current)+'" alt="'+L('完整照片','Full photo')+'"><p>'+current.credit.author+' · '+link(current.credit.licenseUrl,current.credit.license)+' · '+L('提交后可查看原图链接','Source link available after your guess')+'</p>','lightbox');
};
$('#help').onclick=()=>{
  show(L('怎么玩？','How to play'),[
    ['photo',T('校园图寻'),L('观察建筑、路牌和周围环境。拖动、缩放或打开完整照片。','Look for buildings and signs. Drag, zoom or open the full photo.')],
    ['bowl',T('美食图寻'),L('找出餐厅所在的楼或平台。同楼店铺共用参考点，揭晓后会显示楼层。','Pin the building or podium. Venues in the same building share a pin. The answer includes the floor.')],
    ['pin',L('在地图上选点','Place your pin'),L('可反复移动标记，双指或滚轮缩放。点「大学街详图」查看沿线楼层和天桥。','Move your pin as often as you like. Pinch or scroll to zoom. Street detail shows decks and bridges.')],
    ['time',L('提交时停表','Time matters'),L('每题距离分最高 1,000 分，25 米内拿满距离分。照片加载完开始计时，前 5 秒免费，之后每满秒扣 2 分，最多扣 150 分。','Earn up to 1,000 points for accuracy within 25 m. Time runs from photo load until confirmation. After 5 free seconds, lose 2 points per full second, up to 150.')],
    ['bulb',L('提示按次解锁','Optional hints'),L('先解锁区域，再解锁具体线索，每条扣 100 分。重复查看免费，单题最低 0 分。','Reveal the area first, then a clue. Each costs 100 points. Reopening is free. Scores never go below zero.')],
    ['cup',T('排行榜'),hosted?L('在排行榜发起五题排位赛。首页练习不入榜。','Start a five-photo ranked game from the leaderboard. Practice does not count.'):L('账号和排位赛正在内测。当前版本可自由练习。','Accounts and ranked games are in private testing. Enjoy unlimited practice.')]
  ].map(([i,t,p])=>'<div class="help-step">'+icon(i)+'<div><h3>'+t+'</h3><p>'+p+'</p></div></div>').join('')+
    '<p class="footnote">'+L('H 解锁首条提示或收起提示。地图上用方向键移动，Enter 提交，Esc 收起。','H unlocks the first hint or toggles it. Use arrow keys on the map, Enter to confirm, Esc to collapse.')+'</p>'+
    '<p class="footnote">'+L('非官方游戏，距离为直线估算。部分照片为旧照，出行请参考现场路牌和','Unofficial game. Distances are approximate and photos may be dated. For navigation use ')+link('https://www.maps.hku.hk/',L('港大校园地图','HKU Maps'))+' · '+link('https://openfreemap.org/','OpenFreeMap')+'</p>'+
    '<button class="action" id="got">'+L('知道了','Got it')+'</button>');
  $('#got').onclick=closeDialog;
};
function atlas(food=screen==='quiz' && isFood(),term='',scroll=0){
  if(token)return;
  const set=food?FOOD:[...PLACES,...ALBUMS];
  show(T('地点图鉴'),'<div id="atlasControls"><button id="listCampus" aria-pressed="'+!food+'">'+L('校园 ','Campus ')+(PLACES.length+ALBUMS.length)+'</button><button id="listFood" aria-pressed="'+food+'">'+L('美食 ','Food ')+FOOD.length+'</button><input type="search" id="search" aria-label="'+L('搜索图鉴','Search atlas')+'" placeholder="'+L('搜索中英文名、楼名或简称','Name, building or abbreviation')+'"></div><p class="muted" id="count"></p><div class="shelf"></div>','gallery');
  $('#listCampus').onclick=()=>atlas(false);$('#listFood').onclick=()=>atlas(true);
  if(!food){
    $('#count').insertAdjacentHTML('afterend','<div class="extra"><span>'+L('其中 4 处建筑使用校方实景相册','4 buildings use HKU photo galleries')+'</span><button id="albumStart">'+L('联网练习 ↗','Gallery quiz ↗')+'</button></div>');
    $('#albumStart').onclick=openAlbums;
  }
  const input=$('#search');input.value=term;
  input.oninput=()=>{
    const term=input.value.trim().toLowerCase();
    const list=set.filter(p=>{
      const s=[p.name,p.en,p.abbr,p.dish,p.group,p.site,...(diningEn[p.id]?.slice(0,3)||[])].join(' ').toLowerCase();
      return s.includes(term)||hant(s).includes(term)
    });
    const count=set.filter(p=>seen.has(p.id)).length+' / '+set.length;
    $('#count').textContent=term?L('找到 '+list.length+' 项',list.length+' results'):L('已探索 '+count+'　·　点开查看位置和路线',count+' explored · Select a place for directions');
    $('.shelf').innerHTML=list.map(p=>'<button class="tile">'+picture(p)+(seen.has(p.id)?'<b class="seen" aria-label="'+L('已探索','Visited')+'">'+icon('check')+'</b>':'')+nameOf(p)+'<span>'+subOf(p)+'</span></button>').join('');
    content.querySelectorAll('.tile').forEach((btn,i)=>btn.onclick=()=>{
      const pos=modal.scrollTop;details(list[i],()=>atlas(food,term,pos))
    })
  };
  input.oninput();modal.scrollTop=scroll;
}
$('#atlas').onclick=()=>atlas();
function details(p,back,r){
  const media=p.album?'<a class="album-link" href="'+p.album+'" target="_blank" rel="noopener noreferrer">'+picture(p)+'</a>':picture(p);
  const practice=r||screen!=='quiz';
  show(nameOf(p),'<div class="en">'+subOf(p)+(p.abbr&&lang!=='en'?' · '+p.abbr:'')+'</div><div class="preview"><div>'+media+'</div><div id="previewMap" class="map"></div></div>'+
   (r?'<p>'+L('你的标记距地标约 '+r.distance+' 米。','Your pin was '+r.distance+' m away. ')+' · '+seconds(r.elapsed)+' · '+L('时间','Time')+' −'+r.timeCost+' · '+L('提示','Hints')+' −'+r.hintCost+'</p>':'')+note(p)+'<p class="small-credit">'+(p.menu?(p.real?L('校内实拍','On campus'):L('同类菜品示意','Sample dish')):L('照片','Photo'))+'　'+credit(p)+'</p><div class="actions"><button id="back" class="secondary">'+(r?L('返回成绩','Results'):L('返回图鉴','Atlas'))+'</button><button class="action" id="again">'+(practice?L('练习这个地点','Practice here'):L('继续游戏','Resume'))+'</button></div>','wide');
  detailMap=new CampusMap($('#previewMap'));detailMap.truth=p;detailMap.pick=r?.pick;detailMap.reset();
  $('#back').onclick=back;$('#again').onclick=()=>{
    if(!practice)return closeDialog();
    kind=p.menu?'food':'campus';pool=p.menu?FOOD.filter(q=>!q.restricted):p.album?ALBUMS:PLACES;start([p]);
  };
}
function summary(){
  const mistakes=history.filter(r=>r.distance>60).map(r=>r.place);
  const perfect=history.filter(r=>r.distance<=25).length;
  show(L('本局成绩','Round results'),'<div class="tally"><strong>'+sum()+'</strong> / '+(deck.length*1000)+' '+T('分')+'<p>'+L('精准命中 '+perfect+' 题　·　总用时 ',perfect+' within 25 m · Total time ')+seconds(history.reduce((n,r)=>n+r.elapsed,0))+'</p></div>'+
    history.map(r=>'<button class="line-button">'+picture(r.place)+'<strong>'+nameOf(r.place)+'</strong><span>'+r.distance+' m</span><b>+'+r.score+'</b></button>').join('')+
    (token?'<button class="jump" id="seeRanks">'+icon('cup')+L('成绩已保存 · 查看排行榜','Saved · View leaderboard')+'</button>':'')+
    '<p class="footnote">'+L('点开任一题回看位置和扣分。重练不计入排行榜。','Select a result for the location and deductions. Retries are unranked.')+'</p>'+
    '<div class="actions"><button class="secondary" id="retry">'+(mistakes.length?L('重练 '+mistakes.length+' 题','Retry '+mistakes.length):L('重玩本局','Replay'))+'</button><button class="action" id="newGame">'+icon('refresh')+(token?L('再排一局','Ranked again'):L('新一局','New game'))+'</button></div><button id="goLobby" class="exit-review">'+L('返回首页','Home')+'</button>');
  $('#goLobby').onclick=home;
  content.querySelectorAll('.line-button').forEach((b,i)=>b.onclick=()=>details(history[i].place,summary,history[i]));
  $('#retry').onclick=()=>start(mistakes.length?mistakes:deck);
  if(token)$('#seeRanks').onclick=()=>{home();leaderboard(kind)};
  $('#newGame').onclick=()=>token?ranked(kind):start();
}
document.addEventListener('keydown',e=>{
  if(screen!=='quiz'||modal.open||e.altKey||e.ctrlKey||e.metaKey||e.repeat||e.target.closest('select,input'))return;
  if(e.key==='Escape'&&expanded)toggleMap();
  if(!expanded&&e.key.toLowerCase()==='h')useHint();
  if(e.key==='Enter'&&map.pick&&!map.truth&&e.target.tagName!=='BUTTON'){e.preventDefault();reveal()}
});
$('#language').onchange=e=>{
  lang=e.target.value;
  try{localStorage.setItem(prefKey,lang)}catch{}
  translate();map.localize();
  if(screen==='home')home();
  else{questionLabels();map.draw()}
  accountLabel();previewLabel();
};

// An unconfigured static copy never contacts the private player service.
let me;
async function api(action,body){
  if(!hosted)throw 'offline';
  const res=await fetch('/api/'+action,{cache:'no-store',credentials:'same-origin',signal:AbortSignal.timeout?.(16000),
    ...(body?{method:'POST',headers:{'Content-Type':'application/json','X-GeoQuest':'1'},body:JSON.stringify(body)}:{})});
  const data=await res.json();
  if(!res.ok)throw data.error;
  return data;
}
function networkError(e,retry){
  const expired=e==='expired'||e==='login';
  show(expired?L('本局已过期','Round expired'):L('暂时无法连接','Connection problem'),'<p>'+(
    e==='photo'?L('照片未能加载。','Could not load this photo.'):expired?L('请回到首页重新开始。','Return home to start again.'):L('未收到服务器确认，请重试。','The server did not confirm. Please retry.'))+'</p><div class="actions"><button id="quit" class="secondary">'+L('返回首页','Home')+'</button>'+(expired?'':'<button id="try" class="action">'+L('重试','Retry')+'</button>')+'</div>');
  $('#quit').onclick=home;
  if(!expired)$('#try').onclick=()=>{closeDialog();retry()};
}
function accountLabel(){
  const label=me?.nickname||T('我的账号');
  $('#account span').textContent=label;
  $('#account').title=label;$('#account').setAttribute('aria-label',label);
  const beta=L('内测中','Private beta');
  $('#ranks').title=hosted?T('排行榜'):T('排行榜')+' · '+beta;
  if(!hosted){
    $('#account').title=label+' · '+beta;
    $('#account span').textContent=L('账号内测中','Private beta');
  }
}
const privateBeta=()=>message(L('账号与排行榜 · 内测中','Accounts & leaderboard'),L('此功能正在私密试用。现在可以自由练习，练习成绩不会上传。','This feature is in private testing. You can practice here without uploading scores.'));
async function loadProfile(){
  me=await api('me');accountLabel();return me;
}
async function account(mode='campus'){
  if(!hosted)return privateBeta();
  show(T('我的账号'),'<p id="loadMe">'+L('读取账号…','Loading…')+'</p>');
  const loading=$('#loadMe');
  try{
    const player=await loadProfile();
    if(!loading.isConnected)return;
    if(!player.signed){
      show(T('我的账号'),'<p>'+L('使用 ChatGPT 登录后，创建游戏昵称即可参与排位。','Sign in with ChatGPT and choose a nickname to join ranked games.')+'</p><a class="action signin" target="_top" href="/signin-with-chatgpt?return_to=%2F%3Faccount%3D1">'+L('使用 ChatGPT 登录','Sign in with ChatGPT')+'</a>');
      return;
    }
    const best=k=>player.best.find(r=>r.mode===k)?.points??'—';
    show(player.nickname?T('我的账号'):L('注册玩家账号','Create your player profile'),
      (player.nickname?'<div class="bests">'+['campus','food'].map(k=>'<div>'+modeName(k)+'<strong>'+best(k)+'</strong>'+L('个人最佳','Personal best')+'</div>').join('')+'</div>':'')+
      '<form id="profile"><label for="nick">'+L('游戏昵称','Nickname')+'</label><input id="nick" required autocomplete="nickname" maxlength="32" placeholder="'+L('输入 2–16 个字符','Enter 2–16 characters')+'"><p class="footnote">'+L('可用中文、字母、数字、下划线和短横线，以文字或数字开头。','Use 2–16 letters, numbers, underscores or hyphens. Start with a letter or number.')+'</p>'+
      '<p class="muted">'+L('已通过 ChatGPT 登录。榜上只展示昵称、得分和用时。','Signed in with ChatGPT. The board shows your nickname, score and time.')+'</p><p class="error" role="alert"></p><button class="action" id="save">'+(player.nickname?L('保存昵称','Save nickname'):L('注册并查看排行榜','Register & view leaderboard'))+'</button></form>'+
      (player.nickname?'<button id="openRanks" class="jump">'+icon('cup')+T('排行榜')+'</button>':'')+
      '<a class="logout" target="_top" href="/signout-with-chatgpt?return_to=%2F">'+L('退出登录','Sign out')+'</a>');
    $('#nick').value=player.nickname||'';
    if(player.nickname)$('#openRanks').onclick=()=>leaderboard(mode);
    const form=$('#profile');
    form.onsubmit=async e=>{
      e.preventDefault();
      $('#save').disabled=true;
      try{
        const {nickname}=await api('profile',{nickname:$('#nick').value.trim()});
        me.nickname=nickname;accountLabel();
        if(form.isConnected)leaderboard(mode);
      }catch(e){
        if(!form.isConnected)return;
        $('#save').disabled=false;
        $('.error').textContent=e==='taken'?L('这个昵称已被使用。','Nickname already taken.'):e==='invalidName'?L('请按上方格式修改昵称。','Please check the nickname format.'):L('注册未完成，请重试。','Unable to save. Please try again.');
      }
    };
  }catch(e){if(loading.isConnected)networkError(e,()=>account(mode))}
}
let showTrials=true;
try{showTrials=localStorage.getItem('geoquest.tests')!=='off'}catch{}
function breakdown(row,mode){
  const sum=k=>row.trace.reduce((v,q)=>v+q[k],0);
  const alt=q=>Math.max(0,Math.round(1000*Math.exp(-Math.max(q.distance-15,0)/130))-q.timeCost-q.hintCost);
  const total=row.trace.reduce((v,q)=>v+alt(q),0);
  const list=mode==='food'?FOOD:PLACES;
  show(L('测试记录','Test record')+' · '+row.nickname,
    '<p class="muted">'+modeName(mode)+' · '+L('固定题组，模拟落点和用时。右列只调整满分半径，未更改榜单分数。','Fixed questions with simulated pins and times. The 15 m column is a comparison only.')+'</p>'+
    '<div class="trialGrid"><b>'+L('地点','Target')+'</b><b>'+L('误差','Error')+'</b><b>'+L('用时','Time')+'</b><b>'+L('提示','Hints')+'</b><b>25 m</b><b>15 m</b>'+
    row.trace.map(q=>'<span>'+nameOf(list.find(p=>p.id===q.id))+'</span><span>'+q.distance+'m</span><span>'+q.elapsed/1000+'s</span><span>'+q.hints+'</span><b>'+q.score+'</b><b>'+alt(q)+'</b>').join('')+
    '<strong>'+L('合计','Total')+'</strong><span>—</span><span>'+sum('elapsed')/1000+'s</span><span>'+sum('hints')+'</span><b>'+row.points+'</b><b>'+total+'</b></div>'+
    '<button class="action" id="toRanks">'+L('返回排行榜','Back to board')+'</button>');
  $('#toRanks').onclick=()=>leaderboard(mode);
}
async function leaderboard(mode='campus'){
  if(!hosted)return privateBeta();
  show(T('排行榜'),'<div class="rankTabs">'+['campus','food'].map(k=>'<button data-mode="'+k+'" aria-pressed="'+(k===mode)+'">'+modeName(k)+'</button>').join('')+'</div><div id="standings">'+L('加载中…','Loading…')+'</div>');
  content.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>leaderboard(b.dataset.mode));
  const table=$('#standings');
  try{
    const [player,{rows,preview,installed}]=await Promise.all([loadProfile(),api('ranks?mode='+mode+'&trials='+(showTrials?'show':'hide'))]);
    if(!table.isConnected)return;
    const best=player.best?.find(x=>x.mode===mode);
    table.innerHTML='<p class="muted">'+L('每人取五题排位赛最高分，展示前 50 名。同分时总用时短者优先。','Top 50 personal bests from five-photo ranked games. Faster total time breaks ties.')+'</p>'+
      (preview?'<div class="trialOptions">'+(installed?'<label><input type="checkbox" id="simToggle" '+(showTrials?'checked':'')+'>'+L('显示测试角色','Include test players')+'</label><small>'+(showTrials?L('点昵称比较两种评分','Click a test name to compare'):'')+'</small>':'<button id="seedTrials">'+L('载入 8 个模拟玩家的测试成绩','Load results for 8 test players')+'</button>')+'</div>':'')+
      (rows.length?'<div class="rankList"><div class="rankRow headings"><span>#</span><span>'+L('玩家','Player')+'</span><span>'+L('用时','Time')+'</span><span>'+L('得分','Points')+'</span></div>'+
      rows.map((r,i)=>'<div class="rankRow '+(r.mine?'mine':'')+'"><b>'+(i+1)+'</b><strong class="playerName"></strong><span>'+seconds(r.elapsed)+'</span><b>'+r.points+'</b></div>').join('')+'</div>':
      '<div class="empty">'+icon('cup')+L('暂无成绩，来拿下第一名吧！','No scores yet. Claim the first spot!')+'</div>')+
      (best?'<div class="personal">'+L('个人最佳','Personal best')+' <b>'+best.points+'</b> · '+seconds(best.elapsed)+'</div>':'')+
      '<button class="action" id="challenge">'+(player.nickname?L('开始排位赛 · 5 题','Play ranked · 5 photos'):L('注册账号参加排位','Register to play ranked'))+icon('arrow')+'</button>';
    table.querySelectorAll('.playerName').forEach((el,i)=>{
      const r=rows[i];
      if(!r.sample||!r.trace){el.textContent=r.nickname;return}
      const btn=document.createElement('button');btn.className='trial';
      btn.textContent=r.nickname;
      const badge=document.createElement('small');badge.textContent=L('测试','Test');btn.append(badge);
      btn.onclick=()=>breakdown(r,mode);el.append(btn);
    });
    if($('#simToggle'))$('#simToggle').onchange=e=>{
      showTrials=e.target.checked;
      try{localStorage.setItem('geoquest.tests',showTrials?'on':'off')}catch{}
      leaderboard(mode);
    };
    if($('#seedTrials'))$('#seedTrials').onclick=async e=>{
      e.currentTarget.disabled=true;
      try{await api('benchmarks',{});showTrials=true;if(table.isConnected)leaderboard(mode)}
      catch{if(table.isConnected){$('#seedTrials').disabled=false;$('#seedTrials').textContent=L('载入失败，点此重试','Failed. Retry')}}
    };
    $('#challenge').onclick=()=>player.nickname?ranked(mode):account(mode);
  }catch(e){if(table.isConnected)networkError(e,()=>leaderboard(mode))}
}
async function ranked(mode){
  show(modeName(mode),'<p id="starting">'+L('正在抽取五道题…','Picking five photos…')+'</p>');
  const loading=$('#starting');
  try{
    const session=await api('start',{mode});
    if(!loading.isConnected)return;
    kind=mode;pool=isFood()?FOOD.filter(p=>!p.restricted):PLACES;
    start(session.ids.map(id=>pool.find(p=>p.id===id)),session.token);
  }catch(e){if(loading.isConnected)networkError(e,()=>ranked(mode))}
}
$('#account').onclick=()=>account();
$('#ranks').onclick=()=>leaderboard();
home();accountLabel();
if(hosted){
  if(new URLSearchParams(location.search).has('account'))account();
  else loadProfile().catch(()=>{});
}

// Only the invited preview loads the experimental renderer.
function previewLabel(){
  if(!document.body.dataset.preview)return;
  $('#tourMode small').textContent=L('步行探索 · 实景对照','Walk & compare real photos');
  $('#tourMode>svg use').setAttribute('href','#i-arrow');
}
if(document.body.dataset.preview){
  const css=document.createElement('link');css.rel='stylesheet';css.href='tour.css?v=5';document.head.append(css);
  previewLabel();
  $('#tourMode').onclick=()=>{
    if(typeof CampusWalk!=='undefined')return CampusWalk.open();
    const js=document.createElement('script');js.src='tour.js?v=5';
    $('#tourMode').disabled=true;
    js.onload=()=>{$('#tourMode').disabled=false;if(screen==='home')CampusWalk.open()};
    js.onerror=()=>{$('#tourMode').disabled=false;message(T('3D 漫游'),L('无法加载，请重试。','Unable to load. Please retry.'))};
    document.head.append(js);
  };
}
