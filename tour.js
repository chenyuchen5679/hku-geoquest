'use strict';
const CampusWalk=(()=>{
  const root=document.createElement('section');root.id='walk';root.hidden=true;
  document.body.append(root);
  let cameraView,frame,stamp,sceneLoaded=false,loading,active=false,choice=0,place,zoomed=false,evening=false;
  let yaw=0,pitch=0,x=0,z=0,velocityX=0,velocityZ=0,bob=0,dirty=true,walkX=0,walkZ=0,drag=null;
  const keys=new Set();
  const homePoints=[
    ['main',556,107.7,-2.04,.33],
    ['university-street',356,255.5,1.602,.021],
    ['a2',408.13,250.3,.046,.026],
    ['sun',555.1,211.7,3.12,.14],
    ['jockey',215.4,231.41,-2.41,.109],
    ['haking',385,256.7,-1.53,.035],
    ['library',558.35,220.34,-2.03,.271],
    ['shaw-tower',179.38,223.66,-.245,.231],
    ['hui',481.22,295.6,1.68,.178],
    ['hung',532,116,-.22,.43],
    ['visitor',168.65,184.5,-.967,.107]
  ];
  const locations=homePoints.map(([id])=>PLACES.find(p=>p.id===id));
  const script=src=>new Promise((resolve,reject)=>{
    const el=document.createElement('script');el.src=src+'?v=5';el.onload=resolve;el.onerror=reject;document.head.append(el);
  });
  const by=id=>root.querySelector('#'+id);
  const tourButton=(id,svg,txt)=>'<button id="'+id+'" title="'+txt+'" aria-label="'+txt+'">'+icon(svg)+'<span>'+txt+'</span></button>';
  function interfaceHTML(){
    return '<div id="view3d" tabindex="0"></div><div id="walkVeil"></div>'+
      '<div class="walkHead"><button id="walkHome" aria-label="'+L('返回首页','Home')+'">'+icon('home')+'</button>'+
      '<div class="walkName"><small>HKU  /  '+L('漫游预览','WALK PREVIEW')+'</small><select id="walkSelect" aria-label="'+L('跳转到地标','Choose landmark')+'">'+
      locations.map((p,i)=>'<option value="'+i+'">'+nameOf(p)+'</option>').join('')+'</select></div>'+
      '<div class="walkActions">'+tourButton('walkMode','3d',L('俯瞰','Aerial'))+tourButton('walkTime','sun',L('黄昏','Sunset'))+tourButton('walkReset','focus',L('复位','Reset'))+'</div></div>'+
      '<div id="walkLoad"><span></span>'+L('正在搭建校园…','Building campus…')+'</div>'+
      '<button id="walkMini" aria-label="'+L('打开校园地图','Campus map')+'"><div id="walkMap"><img src="assets/campus.svg" alt=""><div id="walkDot"></div></div><b>N ↑</b></button>'+
      '<div id="walkPad" aria-label="'+L('拖动摇杆移动','Drag joystick to move')+'"><i></i><b>↑</b></div>'+
      '<div class="walkFoot"><p id="walkGuide"></p><div class="walkNav">'+tourButton('walkPrev','arrow',L('上一站','Previous'))+
      '<button id="walkPhoto"><img alt=""><span><small></small><strong></strong></span>'+icon('photo')+'</button>'+
      tourButton('walkNext','arrow',L('下一站','Next'))+'</div></div>'+
      '<div class="walkSource">'+L('建筑和坡度为估算','Approximate model')+' · <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a></div>';
  }
  function setGuide(){
    by('walkGuide').textContent=!cameraView?L('当前设备无法启用 WebGL，已切换实景照片导览','WebGL unavailable · Photo guide'):zoomed?
      L('拖动环顾 · 方向键飞行 · 切回步行探索','Drag to look · Arrow keys to fly · Switch to walk'):
      matchMedia('(pointer:coarse)').matches?L('拖动环顾 · 摇杆行走','Drag to look · Joystick to walk'):
      L('拖动环顾 · WASD 行走 · Shift 加速','Drag to look · WASD to walk · Shift to run');
    const button=by('walkMode');
    button.title=zoomed?L('步行','Walk'):L('俯瞰','Aerial');
    button.setAttribute('aria-label',button.title);
    button.innerHTML=icon(zoomed?'walk':'3d')+'<span>'+button.title+'</span>';
  }
  function info(){
    const b=by('walkPhoto');
    b.querySelector('img').src=url(place);b.querySelector('strong').textContent=nameOf(place);
    b.querySelector('small').textContent=L('实景对照','View real photo')+'  ·  '+(choice+1)+' / '+locations.length;
  }
  function compare(){
    if(!place)return;
    show(nameOf(place),'<img class="walkReal" src="'+url(place)+'" alt="'+nameOf(place)+'">'+note(place)+'<p class="small-credit">'+credit(place)+'</p><button class="action" id="backWalk">'+L('继续漫游','Back to campus')+'</button>','wide');
    $('#backWalk').onclick=closeDialog;halt();
  }
  function halt(){
    keys.clear();walkX=walkZ=velocityX=velocityZ=0;drag=null;
    if(by('walkPad'))by('walkPad').querySelector('i').style.transform='';
  }
  function select(i){
    halt();choice=(i+locations.length)%locations.length;
    place=locations[choice];by('walkSelect').value=String(choice);
    [,x,z,yaw,pitch]=homePoints[choice];info();zoomed=false;dirty=true;setGuide();
    if(!cameraView)by('view3d').style.backgroundImage='url("'+url(place)+'")';
    drawMini();by('view3d').focus({preventScroll:true});
  }
  function drawMini(){
    const map=by('walkMap'),dot=by('walkDot');
    const width=map.offsetWidth,scale=width/850;
    const px=x*scale,pz=z*scale;
    dot.style.left=px+'px';dot.style.top=pz+'px';dot.style.transform='rotate('+yaw+'rad)';
    map.style.transform='translate('+(-px)+'px,'+(-pz)+'px)';
  }
  function mapOverview(){
    halt();
    show(L('校园导览','Campus guide'),'<p class="muted">'+L('选择站点跳转。蓝点代表当前位置。','Select a stop. The blue dot is your position.')+'</p><div id="walkOverview"><img src="assets/campus.svg" alt="">'+
      homePoints.map((p,i)=>'<button title="'+nameOf(locations[i])+'" data-stop="'+i+'" style="left:'+p[1]/8.5+'%;top:'+p[2]/5+'%">'+(i+1)+'</button>').join('')+'<i style="left:'+x/8.5+'%;top:'+z/5+'%"></i></div>'+
      '<div class="walkStops">'+locations.map((p,i)=>'<button data-stop="'+i+'">'+(i+1)+' · '+nameOf(p)+'</button>').join('')+'</div>','wide');
    content.querySelectorAll('[data-stop]').forEach(b=>b.onclick=()=>{closeDialog();select(Number(b.dataset.stop))});
  }
  function controls(){
    const view=by('view3d'),pad=by('walkPad');
    by('walkHome').onclick=home;
    by('walkSelect').onchange=e=>select(Number(e.target.value));
    by('walkPrev').onclick=()=>select(choice-1);by('walkNext').onclick=()=>select(choice+1);
    by('walkPhoto').onclick=compare;by('walkMini').onclick=mapOverview;
    by('walkReset').onclick=()=>select(choice);
    by('walkMode').onclick=()=>{
      if(zoomed&&cameraView.blocked(x,z))return select(choice);
      zoomed=!zoomed;pitch=zoomed?-1.12:.06;setGuide();dirty=true;
    };
    by('walkTime').onclick=()=>{
      evening=!evening;cameraView.daylight(evening);dirty=true;
      const name=evening?L('日间','Daylight'):L('黄昏','Sunset');
      const b=by('walkTime');b.title=name;b.setAttribute('aria-label',name);b.querySelector('span').textContent=name;
      b.classList.toggle('evening',evening);
    };
    view.onpointerdown=e=>{if(!cameraView)return;view.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,e.pointerId]};
    view.onpointermove=e=>{
      if(!drag||drag[2]!==e.pointerId)return;
      yaw-=(e.clientX-drag[0])*.0041;
      pitch=clamp(pitch+(e.clientY-drag[1])*.0036,-1.48,1.27);
      drag[0]=e.clientX;drag[1]=e.clientY;dirty=true;
    };
    view.onlostpointercapture=view.onpointerup=view.onpointercancel=()=>{drag=null};
    function joystick(e){
      if(!pad.hasPointerCapture(e.pointerId))return;
      const r=pad.getBoundingClientRect(),dx=e.clientX-(r.x+r.width/2),dy=e.clientY-(r.y+r.height/2);
      const f=Math.max(28,Math.hypot(dx,dy));walkX=dx/f;walkZ=-dy/f;
      pad.querySelector('i').style.transform='translate('+walkX*28+'px,'+(-walkZ*28)+'px)';
    }
    pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);joystick(e)};
    pad.onpointermove=joystick;
    pad.onlostpointercapture=pad.onpointercancel=pad.onpointerup=()=>{walkX=walkZ=0;pad.querySelector('i').style.transform=''};
    window.addEventListener('keydown',e=>{
      if(!active||modal.open||e.altKey||e.ctrlKey||e.metaKey||e.target.tagName==='SELECT')return;
      if(e.code==='Escape'){home();return}
      if(!['KeyW','KeyS','KeyA','KeyD','KeyQ','KeyE','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','ShiftLeft','ShiftRight'].includes(e.code))return;
      e.preventDefault();keys.add(e.code);
    });
    window.addEventListener('keyup',e=>keys.delete(e.code));
    window.addEventListener('blur',halt);
    new ResizeObserver(size).observe(root);
  }
  function size(){
    if(!active||!cameraView)return;
    cameraView.resize(root.clientWidth,root.clientHeight);dirty=true;drawMini();
  }
  function loop(now){
    if(!active||!cameraView)return;
    const dt=clamp((now-stamp)/1000,0,.085);stamp=now;
    if(modal.open)halt();
    const down=(...a)=>Number(a.some(k=>keys.has(k)));
    const turn=down('ArrowRight','KeyE')-down('ArrowLeft','KeyQ');
    if(turn){yaw+=turn*1.67*dt;dirty=true}
    const sx=walkX+down('KeyD')-down('KeyA'),sz=walkZ+down('KeyW','ArrowUp')-down('KeyS','ArrowDown');
    const v=(zoomed?30:down('ShiftLeft','ShiftRight')?6.7:3.25)/Math.max(1,Math.hypot(sx,sz));
    const accel=1-Math.exp(-13*dt);
    velocityX+=(v*(sx*Math.cos(yaw)+sz*Math.sin(yaw))-velocityX)*accel;
    velocityZ+=(v*(sx*Math.sin(yaw)-sz*Math.cos(yaw))-velocityZ)*accel;
    if(Math.abs(velocityX)+Math.abs(velocityZ)>.018){
      const nx=clamp(x+velocityX*dt,65,799),nz=clamp(z+velocityZ*dt,78,472);
      const ox=x,oz=z;
      if(zoomed||!cameraView.blocked(nx,z))x=nx;
      if(zoomed||!cameraView.blocked(x,nz))z=nz;
      bob+=Math.hypot(ox-x,oz-z)*3.65;dirty=true;
    }
    if(dirty){
      const head=zoomed?101:1.66+(matchMedia('(prefers-reduced-motion:reduce)').matches?0:.025*Math.sin(bob));
      cameraView.render(x,cameraView.terrain(x,z)+head,z,yaw,pitch);
      drawMini();dirty=false;
    }
    frame=requestAnimationFrame(loop);
  }
  async function open(){
    screenTo('walk');$('header').hidden=true;root.hidden=false;active=true;
    if(!sceneLoaded){
      root.innerHTML=interfaceHTML();controls();sceneLoaded=true;
    }
    if(!cameraView){
      try{
        loading??=Promise.all(['vendor/three.min.js','assets/world.js','assets/routes.js','campus3d.js'].map(script));
        await loading;
        if(!active)return;
        const canvas=document.createElement('canvas');
        cameraView=createCampus(canvas);by('view3d').append(canvas);
      }catch(error){console.error('3D preview failed',error.message);root.classList.add('photoOnly')}
    }
    if(!active)return;
    by('walkLoad').hidden=true;select(0);size();stamp=performance.now();
    cancelAnimationFrame(frame);frame=requestAnimationFrame(loop);
  }
  function close(){
    active=false;cancelAnimationFrame(frame);halt();root.hidden=true;$('header').hidden=false;
  }
  return {open,close};
})();
